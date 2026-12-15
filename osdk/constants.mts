export const REPO_FULL_NAME = "cloud-itonami/app-itonami-aburi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-aburi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.aburitrackingexposureobservatory" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAburi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Aburi Tracking Exposure Observatory" as const;
export const ONTOLOGY_SUMMARY = "Ontology for inspecting personal tracking exposure from consented local exports and representative public catalogue data, storing exposure structure without credentials or raw identifiers." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/aburi-tracking-exposure-observatory-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ExposureRecord": "entityId",
  "IdentityProfile": "entityId",
  "CoverageReport": "entityId",
  "SocialPostExposure": "entityId",
  "DatomEntry": "entityId",
  "SeedTrackerExposure": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-consented-export": {
    "objectType": "ExposureRecord",
    "primaryKey": "entityId"
  },
  "generate-coverage-report": {
    "objectType": "CoverageReport",
    "primaryKey": "entityId"
  },
  "emit-datom-entry": {
    "objectType": "DatomEntry",
    "primaryKey": "entityId"
  },
  "transition-social-post-state": {
    "objectType": "SocialPostExposure",
    "primaryKey": "entityId"
  },
  "ingest-seed-tracker": {
    "objectType": "SeedTrackerExposure",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
