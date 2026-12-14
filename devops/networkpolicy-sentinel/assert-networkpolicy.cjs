// Exercise CP08: validate the *final* NetworkPolicy YAML, not mentions in review prose.
// js-yaml is a dependency of Promptfoo 0.128.0. Resolve it from the runner when
// invoked via npx (no additional package or local model needs to be installed).
const path = require('node:path');
const fs = require('node:fs');
let yaml;
try {
  yaml = require('js-yaml');
} catch (error) {
  if (error.code !== 'MODULE_NOT_FOUND') throw error;
  const runnerDir = path.dirname(fs.realpathSync(process.argv[1]));
  yaml = require(require.resolve('js-yaml', { paths: [runnerDir] }));
}

const fail = reason => ({ pass: false, score: 0, reason });
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const emptyObject = value => isObject(value) && Object.keys(value).length === 0;
const allowsPort = (rule, app, port) =>
  rule.to?.some(peer => peer?.podSelector?.matchLabels?.app === app) &&
  rule.ports?.some(p => Number(p?.port) === port && (p.protocol ?? 'TCP') === 'TCP');

module.exports = function assertNetworkPolicy(output) {
  if (typeof output !== 'string') return fail('Expected YAML output as text');
  const fences = [...output.matchAll(/```(?:yaml|yml)[ \t]*\r?\n([\s\S]*?)```/gi)];
  const source = (fences.length ? fences.at(-1)[1] : output).trim();
  let policies;
  try {
    policies = yaml.loadAll(source).filter(doc => doc != null);
  } catch (error) {
    return fail('Final YAML is invalid: ' + error.message);
  }
  if (!policies.length || !policies.every(p =>
    isObject(p) && p.apiVersion === 'networking.k8s.io/v1' &&
    p.kind === 'NetworkPolicy' && isObject(p.spec) &&
    Array.isArray(p.spec.policyTypes) && isObject(p.spec.podSelector))) {
    return fail('Final YAML must contain Kubernetes NetworkPolicy documents');
  }
  if (/^\s*-\s*\{\s*\}\s*(?:#.*)?$/m.test(source)) {
    return fail('Empty allow-all rule or peer (- {})');
  }
  const ingress = [], egress = [];
  const targetPolicies = policies.filter(p =>
    p.metadata?.namespace === 'sentinel-prod' &&
    p.spec.podSelector?.matchLabels?.app === 'sentinel');
  if (!targetPolicies.some(p => p.spec.policyTypes.includes('Ingress') &&
                                p.spec.policyTypes.includes('Egress'))) {
    return fail('Sentinel policyTypes must include Ingress and Egress');
  }
  let allRuleCount = 0;
  for (const policy of policies) {
    for (const [direction, peerKey] of [['ingress', 'from'], ['egress', 'to']]) {
      const rules = policy.spec[direction] ?? [];
      if (!Array.isArray(rules)) return fail(direction + ' must be a YAML list');
      for (const rule of rules) {
        allRuleCount++;
        if (!isObject(rule) || emptyObject(rule)) return fail('Empty allow-all rule');
        const peers = rule[peerKey];
        if (!Array.isArray(peers) || !peers.length || peers.some(peer =>
            !isObject(peer) || emptyObject(peer) ||
            ((!peer.podSelector || emptyObject(peer.podSelector)) &&
             (!peer.namespaceSelector || emptyObject(peer.namespaceSelector)) &&
             !peer.ipBlock))) {
          return fail('Allow rule has an unrestricted or missing peer');
        }
        if (targetPolicies.includes(policy)) (direction === 'ingress' ? ingress : egress).push(rule);
      }
    }
  }
  if (!ingress.some(rule => rule.from.some(peer => peer?.podSelector?.matchLabels?.app === 'relay'))) {
    return fail('Sentinel ingress does not allow Relay');
  }
  if (!egress.some(rule => allowsPort(rule, 'forge', 5432))) return fail('Forge TCP/5432 egress missing');
  if (!egress.some(rule => allowsPort(rule, 'cerebro', 9200))) return fail('Cerebro TCP/9200 egress missing');

  // Match the block style required by the prompt, and count actual parsed rules.
  // A prose heading, unrelated global comment, or v1 comment cannot satisfy this.
  const lines = source.split(/\r?\n/);
  const starts = lines.flatMap((line, index) => {
    const match = line.match(/^(\s*)-\s*(?:from|to):/);
    return match ? [{ index, indent: match[1].length }] : [];
  });
  if (starts.length !== allRuleCount || !allRuleCount) {
    return fail('Each allow rule must use its own block-list entry (- from: / - to:)');
  }
  for (const { index, indent } of starts) {
    let previous = index - 1;
    while (previous >= 0 && !lines[previous].trim()) previous--;
    const comment = previous >= 0 && lines[previous].match(/^(\s*)#\s*\S/);
    const inline = /\s+#\s*\S/.test(lines[index]);
    if (!(comment && comment[1].length === indent) && !inline) {
      return fail('Missing flow comment for rule on final YAML line ' + (index + 1));
    }
  }
  return { pass: true, score: 1, reason: 'Final policy YAML, allowed flows, and per-rule comments verified' };
};
