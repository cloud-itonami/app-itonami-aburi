import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-aburi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objExposureRecord = defineObject({
  apiName: "ExposureRecord",
  displayName: "Exposure Record",
  pluralDisplayName: "Exposure Records",
  description: "A single tracking exposure event derived from a consented local export, capturing the structure of what was observed without storing raw identifiers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exposureType: str(),
    observedAt: ts(),
    consentScope: str(),
    isConsented: bool(),
    catalogueReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityProfile = defineObject({
  apiName: "IdentityProfile",
  displayName: "Identity Profile",
  pluralDisplayName: "Identity Profiles",
  description: "A member's DID-based identity profile used to scope exposure inspection to their own consented data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    profileCreatedAt: ts(),
    isVerified: bool(),
    journalPath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "An aggregated report summarizing tracking exposure coverage across a member's consented exports and representative catalogue data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportGeneratedAt: ts(),
    totalExposureCount: int(),
    coverageRatio: dbl(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPostExposure = defineObject({
  apiName: "SocialPostExposure",
  displayName: "Social Post Exposure",
  pluralDisplayName: "Social Post Exposures",
  description: "A tracking exposure event specifically associated with social media posts, tracked via the state machine in the social_post cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postReference: str(),
    stateMachineState: str(),
    transitionedAt: ts(),
    isAutomated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomEntry = defineObject({
  apiName: "DatomEntry",
  displayName: "Datom Entry",
  pluralDisplayName: "Datom Entrys",
  description: "A datom emitted by the datom_emit method, representing a single fact in the observatory's knowledge graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomAttribute: str(),
    datomValue: str(),
    emittedAt: ts(),
    isRetracted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeedTrackerExposure = defineObject({
  apiName: "SeedTrackerExposure",
  displayName: "Seed Tracker Exposure",
  pluralDisplayName: "Seed Tracker Exposures",
  description: "A representative seed entry from the public catalogue used for exposure comparison and coverage analysis.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackerCategory: str(),
    catalogueVersion: str(),
    isRepresentative: bool(),
    ingestedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIdentityProfileHasExposureRecord = defineLink({
  apiName: "identityProfileHasExposureRecord",
  one: {
    object: objIdentityProfile,
    metadata: {
      apiName: "exposureRecords",
      displayName: "exposureRecords",
      pluralDisplayName: "exposureRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExposureRecord,
    metadata: {
      apiName: "identityProfile",
      displayName: "identityProfile",
      pluralDisplayName: "identityProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExposureRecordHasDatomEntry = defineLink({
  apiName: "exposureRecordHasDatomEntry",
  one: {
    object: objExposureRecord,
    metadata: {
      apiName: "datomEntries",
      displayName: "datomEntries",
      pluralDisplayName: "datomEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomEntry,
    metadata: {
      apiName: "exposureRecord",
      displayName: "exposureRecord",
      pluralDisplayName: "exposureRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoverageReportReferencesExposureRecord = defineLink({
  apiName: "coverageReportReferencesExposureRecord",
  one: {
    object: objCoverageReport,
    metadata: {
      apiName: "referencedExposureRecords",
      displayName: "referencedExposureRecords",
      pluralDisplayName: "referencedExposureRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExposureRecord,
    metadata: {
      apiName: "coverageReport",
      displayName: "coverageReport",
      pluralDisplayName: "coverageReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeedTrackerExposureMapsToExposureRecord = defineLink({
  apiName: "seedTrackerExposureMapsToExposureRecord",
  one: {
    object: objSeedTrackerExposure,
    metadata: {
      apiName: "matchedExposureRecords",
      displayName: "matchedExposureRecords",
      pluralDisplayName: "matchedExposureRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExposureRecord,
    metadata: {
      apiName: "seedTrackerExposure",
      displayName: "seedTrackerExposure",
      pluralDisplayName: "seedTrackerExposure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPostExposureBelongsToExposureRecord = defineLink({
  apiName: "socialPostExposureBelongsToExposureRecord",
  one: {
    object: objSocialPostExposure,
    metadata: {
      apiName: "parentExposureRecord",
      displayName: "parentExposureRecord",
      pluralDisplayName: "parentExposureRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExposureRecord,
    metadata: {
      apiName: "socialPostExposures",
      displayName: "socialPostExposures",
      pluralDisplayName: "socialPostExposures",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestConsentedExport = defineCreateObjectAction({
  objectType: objExposureRecord,
  apiName: "ingest-consented-export",
  displayName: "Ingest Consented Export",
  description: "Ingest a member's consented local export file, creating exposure records from the parsed tracking data without storing raw identifiers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    exposureType: reqStr(),
    observedAt: reqTs(),
    consentScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCoverageReport = defineCreateObjectAction({
  objectType: objCoverageReport,
  apiName: "generate-coverage-report",
  displayName: "Generate Coverage Report",
  description: "Run the coverage_report method to produce an aggregated report comparing the member's consented exports against representative catalogue data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportGeneratedAt: reqTs(),
    totalExposureCount: reqInt(),
    coverageRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEmitDatomEntry = defineCreateObjectAction({
  objectType: objDatomEntry,
  apiName: "emit-datom-entry",
  displayName: "Emit Datom Entry",
  description: "Invoke the datom_emit method to emit a new datom into the observatory's knowledge graph based on analyzed exposure data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomAttribute: reqStr(),
    datomValue: reqStr(),
    emittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionSocialPostState = defineCreateObjectAction({
  objectType: objSocialPostExposure,
  apiName: "transition-social-post-state",
  displayName: "Transition Social Post State",
  description: "Advance the social post state machine to the next state based on detected tracking activity in the member's exports.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postReference: reqStr(),
    stateMachineState: reqStr(),
    transitionedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestSeedTracker = defineCreateObjectAction({
  objectType: objSeedTrackerExposure,
  apiName: "ingest-seed-tracker",
  displayName: "Ingest Seed Tracker",
  description: "Ingest a representative seed tracker entry from the public catalogue for use in coverage analysis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackerCategory: reqStr(),
    catalogueVersion: reqStr(),
    isRepresentative: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
