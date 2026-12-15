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
    catalogueVersion: {
      displayName: 'CatalogueVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isRepresentative: {
      displayName: 'IsRepresentative';
      multiplicity: false;
      nullable: false;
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
   * Ingest a representative seed tracker entry from the public catalogue for use in coverage analysis.
   */
  export interface Params {
    readonly catalogueVersion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isRepresentative: ActionParam.PrimitiveType<'boolean'>;

    readonly trackerCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a representative seed tracker entry from the public catalogue for use in coverage analysis.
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
 * Ingest a representative seed tracker entry from the public catalogue for use in coverage analysis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} catalogueVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} isRepresentative
 * @param {ActionParam.PrimitiveType<"string">} trackerCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestSeedTracker extends ActionDefinition<ingestSeedTracker.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestSeedTracker';
    description: 'Ingest a representative seed tracker entry from the public catalogue for use in coverage analysis.';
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
