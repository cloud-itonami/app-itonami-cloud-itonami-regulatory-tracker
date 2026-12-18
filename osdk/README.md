<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-regulatory-tracker — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-regulato-v1`
- **Display Name**: REGULATORY-TRACKER Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `regulatoryTrackerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `regulatoryTrackerToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `RegulatoryTrackerSchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (REGULATORY-TRACKER).
- `RegulatoryTrackerConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.ContentAddressedArtifact.
- `RegulatoryTrackerCrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting REGULATORY-TRACKER concepts to external registries.
- `RegulatoryTrackerReceipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for REGULATORY-TRACKER.
