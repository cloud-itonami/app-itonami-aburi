<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-aburi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-aburi-v1`
- **Display Name**: Aburi Tracking Exposure Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `aburiTrackingExposureToRepositoryAnchor` -> `gov.RepositoryAnchor`, `aburiTrackingExposureToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IdentityProfile` (PK: `entityId`) — Consented identity profile derived from DID documents; stores structural metadata only, never raw credentials or identifiers.
- `ExposureRecord` (PK: `entityId`) — Structural representation of a tracking exposure event derived from consented exports or public catalogue data.
- `SeedTrackerExposure` (PK: `entityId`) — Representative seed tracker exposure entry from the public catalogue, used as a baseline for comparison.
- `SocialPostExposure` (PK: `entityId`) — Exposure event linked to a social post state machine transition, tracking how personal data surfaces in public social contexts.
- `DatomEntry` (PK: `entityId`) — Individual datom emitted by the observatory during analysis, representing a single fact in the exposure graph.
- `CoverageReport` (PK: `entityId`) — Aggregated coverage report summarizing exposure analysis results across identity profiles, trackers, and social posts.
