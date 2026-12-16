import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIdentityProfile = defineObject({
  apiName: "IdentityProfile",
  displayName: "Identity Profile",
  pluralDisplayName: "Identity Profiles",
  description: "Consented identity profile derived from DID documents; stores structural metadata only, never raw credentials or identifiers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didDocumentHash: str(),
    consentScope: str(),
    profileCreatedAt: ts(),
    profileActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExposureRecord = defineObject({
  apiName: "ExposureRecord",
  displayName: "Exposure Record",
  pluralDisplayName: "Exposure Records",
  description: "Structural representation of a tracking exposure event derived from consented exports or public catalogue data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    exposureSource: str(),
    exposureSeverity: dbl(),
    exposureDetectedAt: ts(),
    exposureResolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeedTrackerExposure = defineObject({
  apiName: "SeedTrackerExposure",
  displayName: "Seed Tracker Exposure",
  pluralDisplayName: "Seed Tracker Exposures",
  description: "Representative seed tracker exposure entry from the public catalogue, used as a baseline for comparison.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackerCategory: str(),
    catalogueEntryCount: int(),
    seedIngestedAt: ts(),
    seedVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPostExposure = defineObject({
  apiName: "SocialPostExposure",
  displayName: "Social Post Exposure",
  pluralDisplayName: "Social Post Exposures",
  description: "Exposure event linked to a social post state machine transition, tracking how personal data surfaces in public social contexts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postState: str(),
    postVisibility: str(),
    postTransitionedAt: ts(),
    postFlaggedForReview: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomEntry = defineObject({
  apiName: "DatomEntry",
  displayName: "Datom Entry",
  pluralDisplayName: "Datom Entrys",
  description: "Individual datom emitted by the observatory during analysis, representing a single fact in the exposure graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datomAttribute: str(),
    datomValue: str(),
    datomEmittedAt: ts(),
    datomValidated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageReport = defineObject({
  apiName: "CoverageReport",
  displayName: "Coverage Report",
  pluralDisplayName: "Coverage Reports",
  description: "Aggregated coverage report summarizing exposure analysis results across identity profiles, trackers, and social posts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportGeneratedAt: ts(),
    totalExposureCount: int(),
    coverageRatio: dbl(),
    reportComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkExposureRecordReferencesSeedTracker = defineLink({
  apiName: "exposureRecordReferencesSeedTracker",
  one: {
    object: objExposureRecord,
    metadata: {
      apiName: "seedTrackerExposures",
      displayName: "seedTrackerExposures",
      pluralDisplayName: "seedTrackerExposures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeedTrackerExposure,
    metadata: {
      apiName: "exposureRecord",
      displayName: "exposureRecord",
      pluralDisplayName: "exposureRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExposureRecordLinkedToSocialPost = defineLink({
  apiName: "exposureRecordLinkedToSocialPost",
  one: {
    object: objExposureRecord,
    metadata: {
      apiName: "socialPostExposures",
      displayName: "socialPostExposures",
      pluralDisplayName: "socialPostExposures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPostExposure,
    metadata: {
      apiName: "exposureRecord",
      displayName: "exposureRecord",
      pluralDisplayName: "exposureRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSocialPostExposureEmitsDatomEntry = defineLink({
  apiName: "socialPostExposureEmitsDatomEntry",
  one: {
    object: objSocialPostExposure,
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
      apiName: "socialPostExposure",
      displayName: "socialPostExposure",
      pluralDisplayName: "socialPostExposure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoverageReportAggregatesExposureRecords = defineLink({
  apiName: "coverageReportAggregatesExposureRecords",
  one: {
    object: objCoverageReport,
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
      apiName: "coverageReport",
      displayName: "coverageReport",
      pluralDisplayName: "coverageReport",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "aburiTrackingExposureToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "aburiTrackingExposureGovernedRecords",
      displayName: "aburiTrackingExposureGovernedRecords",
      pluralDisplayName: "aburiTrackingExposureGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityProfile,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "aburiTrackingExposureToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "aburiTrackingExposureDomainItems",
      displayName: "aburiTrackingExposureDomainItems",
      pluralDisplayName: "aburiTrackingExposureDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIdentityProfile,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestConsentedExport = defineCreateObjectAction({
  objectType: objIdentityProfile,
  apiName: "ingest-consented-export",
  displayName: "Ingest Consented Export",
  description: "Ingest a consented local export to create or update an identity profile, validating DID document hash and consent scope.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didDocumentHash: reqStr(),
    consentScope: reqStr(),
    profileCreatedAt: reqTs(),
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
  description: "Ingest a representative seed tracker entry from the public catalogue for baseline comparison.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackerCategory: reqStr(),
    catalogueEntryCount: reqInt(),
    seedIngestedAt: reqTs(),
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
  description: "Advance the social post state machine to the next valid state, enforcing transition rules defined in the state machine.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postState: reqStr(),
    postVisibility: reqStr(),
    postTransitionedAt: reqTs(),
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
  description: "Emit a new datom entry from the analysis pipeline, binding validation digest to execution mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datomAttribute: reqStr(),
    datomValue: reqStr(),
    datomEmittedAt: reqTs(),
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
  description: "Generate an aggregated coverage report across all exposure records, identity profiles, and seed trackers.",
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
