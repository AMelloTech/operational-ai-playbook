---
checkpoint: 06
prompt: devops/endurecer-networkpolicy-sentinel
prompt_version: 1.0.0
provider: ChatGPT (provider details not exposed)
model: GPT-6 Luna
effort: Medium (user-reported)
status: executed
---

# Checkpoint 06 — Iterative NetworkPolicy execution

## Assumptions and blocking questions

- Sentinel destination ports for Relay and API gateway ingress were not supplied. The policies below therefore constrain ingress by source identity but omit `ports`, which means all ports from those two sources. This is a material open question; confirm application ports before production use.
- Kubernetes namespace selectors use the standard immutable `kubernetes.io/metadata.name` label. Confirm the cluster exposes it as expected.
- CNI enforcement is unknown. A syntactically accepted NetworkPolicy may have no effect if the network plugin does not enforce policies.
- Additional legitimate flows such as probes, monitoring, service mesh, or control-plane access were not specified and are not added.

## v1 — Initial draft

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: sentinel-default-deny
  namespace: sentinel-prod
spec:
  podSelector: {}
  policyTypes:
    - Ingress
    - Egress
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: sentinel-allow-required-flows
  namespace: sentinel-prod
spec:
  podSelector:
    matchLabels:
      app: sentinel
  policyTypes:
    - Ingress
    - Egress
  ingress:
    - from:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: relay-prod
          podSelector:
            matchLabels:
              app: relay
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: edge
          podSelector:
            matchLabels:
              app: api-gateway
  egress:
    - to:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: forge-prod
          podSelector:
            matchLabels:
              app: forge
      ports:
        - protocol: TCP
          port: 5432
    - to:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: cerebro-prod
          podSelector:
            matchLabels:
              app: cerebro
      ports:
        - protocol: TCP
          port: 9200
    - to:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: kube-system
          podSelector:
            matchLabels:
              k8s-app: kube-dns
      ports:
        - protocol: UDP
          port: 53
```

## Verification of v1

| Reviewer question | Finding | Severity/status |
| --- | --- | --- |
| Does default deny cover all pods and both directions? | Yes: empty `podSelector` plus both policy types, with no allow rules in this policy. | Pass |
| Are Sentinel pods selected narrowly? | `app: sentinel` in `sentinel-prod`. | Pass |
| Are cross-namespace peers correctly combined? | Each peer has namespace and pod selectors together, so both must match. The two ingress peers are alternatives. | Pass |
| Are egress ports limited to the specified services/ports? | Forge TCP/5432 and Cerebro TCP/9200 are scoped to the supplied identities. | Pass |
| Is DNS complete? | UDP/53 is allowed, TCP/53 is missing. | Defect — fix in v2 |
| Are there wildcard allows? | No empty peer or empty rule is used. | Pass |
| Does every allow have a flow comment? | Comments are missing. | Defect — fix in v2 |
| Are ingress destination ports least-privilege? | Not supplied; omitted `ports` allows any port from only the specified source pods. | Open question; cannot safely invent ports |
| Is CNI enforcement confirmed? | No CNI information supplied. | Open question |
| What happens to other namespace pods? | Namespace-wide default deny isolates them for ingress and egress; this Sentinel allow policy does not permit flows for non-Sentinel pods. | Pass; confirm no other required namespace traffic is omitted |

## v2 — Refined manifest

```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: sentinel-default-deny
  namespace: sentinel-prod
spec:
  podSelector: {}
  policyTypes:
    - Ingress
    - Egress
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: sentinel-allow-required-flows
  namespace: sentinel-prod
spec:
  podSelector:
    matchLabels:
      app: sentinel
  policyTypes:
    - Ingress
    - Egress
  ingress:
    # Permit event-consumption connections from Relay pods. Destination port remains open pending confirmation.
    - from:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: relay-prod
          podSelector:
            matchLabels:
              app: relay
    # Permit platform API gateway connections. Destination port remains open pending confirmation.
    - from:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: edge
          podSelector:
            matchLabels:
              app: api-gateway
  egress:
    # Permit Sentinel access to the Forge warehouse over PostgreSQL.
    - to:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: forge-prod
          podSelector:
            matchLabels:
              app: forge
      ports:
        - protocol: TCP
          port: 5432
    # Permit Sentinel search requests to Cerebro's Elasticsearch endpoint.
    - to:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: cerebro-prod
          podSelector:
            matchLabels:
              app: cerebro
      ports:
        - protocol: TCP
          port: 9200
    # Permit DNS lookups to the internal kube-dns pods over UDP and TCP.
    - to:
        - namespaceSelector:
            matchLabels:
              kubernetes.io/metadata.name: kube-system
          podSelector:
            matchLabels:
              k8s-app: kube-dns
      ports:
        - protocol: UDP
          port: 53
        - protocol: TCP
          port: 53
```

## Verification of v2

- Default-deny policy selects all pods in `sentinel-prod` and isolates both ingress and egress: **pass**.
- Allow policy selects only `app=sentinel`: **pass**.
- Relay, API gateway, Forge, Cerebro, and DNS peers use the exact supplied namespace and pod labels: **pass**, subject to verifying standard namespace labels in-cluster.
- Forge and Cerebro egress are restricted to TCP/5432 and TCP/9200: **pass**.
- DNS uses both UDP and TCP port 53: **pass**.
- No wildcard allow rules; each allow rule has a comment: **pass**.
- Ingress ports and CNI enforcement remain open questions. No further correction can be made safely from supplied facts. Therefore **v2 is final given current inputs**; confirm ingress destination ports and CNI enforcement before production rollout.

## Final application notes

Apply and validate the policy set in a representative preproduction namespace first. Check CNI policy enforcement and namespace labels, inspect selected endpoints, then test allowed and denied flows from representative pods. Applying default deny before the matching allows can interrupt existing connectivity; coordinate rollout so required allow policies are available as part of a controlled change, and monitor application health. These checks were not performed here.
