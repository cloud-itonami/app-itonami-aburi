import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestSeedTracker {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catalogueEntryCount: {
      displayName: 'CatalogueEntryCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    seedIngestedAt: {
      displayName: 'SeedIngestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    seedVerified: {
      displayName: 'SeedVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    trackerCategory: {
      displayName: 'TrackerCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Ingest a representative seed tracker entry from the public catalogue for baseline comparison.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalogueEntryCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly seedIngestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly seedVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly trackerCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a representative seed tracker entry from the public catalogue for baseline comparison.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestSeedTracker.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestSeedTracker.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a representative seed tracker entry from the public catalogue for baseline comparison.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"integer">} catalogueEntryCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} seedIngestedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [seedVerified]
 * @param {ActionParam.PrimitiveType<"string">} trackerCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestSeedTracker extends ActionDefinition<ingestSeedTracker.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestSeedTracker';
    description: 'Ingest a representative seed tracker entry from the public catalogue for baseline comparison.';
    displayName: 'Ingest Seed Tracker';
    modifiedEntities: {
      SeedTrackerExposure: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestSeedTracker.ParamsDefinition;
    rid: 'ri.action.ingest-seed-tracker';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-seed-tracker';

    signatures: ingestSeedTracker.Signatures;
  };
  apiName: 'ingestSeedTracker';
  type: 'action';
  unsanitizedApiName: 'ingest-seed-tracker';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestSeedTracker: ingestSeedTracker = {
  apiName: 'ingestSeedTracker',
  type: 'action',
  unsanitizedApiName: 'ingest-seed-tracker',
  osdkMetadata: $osdkMetadata,
};
