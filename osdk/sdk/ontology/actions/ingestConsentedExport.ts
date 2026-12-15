import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestConsentedExport {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    catalogueReference: {
      displayName: 'CatalogueReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    consentScope: {
      displayName: 'ConsentScope';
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
    exposureType: {
      displayName: 'ExposureType';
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
    isConsented: {
      displayName: 'IsConsented';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Ingest a member's consented local export file, creating exposure records from the parsed tracking data without storing raw identifiers.
   */
  export interface Params {
    readonly catalogueReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly consentScope: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exposureType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsented?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly observedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a member's consented local export file, creating exposure records from the parsed tracking data without storing raw identifiers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestConsentedExport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestConsentedExport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a member's consented local export file, creating exposure records from the parsed tracking data without storing raw identifiers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [catalogueReference]
 * @param {ActionParam.PrimitiveType<"string">} consentScope
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} exposureType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsented]
 * @param {ActionParam.PrimitiveType<"timestamp">} observedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestConsentedExport extends ActionDefinition<ingestConsentedExport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestConsentedExport';
    description: "Ingest a member's consented local export file, creating exposure records from the parsed tracking data without storing raw identifiers.";
    displayName: 'Ingest Consented Export';
    modifiedEntities: {
      ExposureRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestConsentedExport.ParamsDefinition;
    rid: 'ri.action.ingest-consented-export';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-consented-export';

    signatures: ingestConsentedExport.Signatures;
  };
  apiName: 'ingestConsentedExport';
  type: 'action';
  unsanitizedApiName: 'ingest-consented-export';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestConsentedExport: ingestConsentedExport = {
  apiName: 'ingestConsentedExport',
  type: 'action',
  unsanitizedApiName: 'ingest-consented-export',
  osdkMetadata: $osdkMetadata,
};
