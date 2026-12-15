import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace emitDatomEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datomAttribute: {
      displayName: 'DatomAttribute';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    datomValue: {
      displayName: 'DatomValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    emittedAt: {
      displayName: 'EmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isRetracted: {
      displayName: 'IsRetracted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Invoke the datom_emit method to emit a new datom into the observatory's knowledge graph based on analyzed exposure data.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datomAttribute: ActionParam.PrimitiveType<'string'>;

    readonly datomValue: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRetracted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invoke the datom_emit method to emit a new datom into the observatory's knowledge graph based on analyzed exposure data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: emitDatomEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<emitDatomEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invoke the datom_emit method to emit a new datom into the observatory's knowledge graph based on analyzed exposure data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datomAttribute
 * @param {ActionParam.PrimitiveType<"string">} datomValue
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} emittedAt
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRetracted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface emitDatomEntry extends ActionDefinition<emitDatomEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'emitDatomEntry';
    description: "Invoke the datom_emit method to emit a new datom into the observatory's knowledge graph based on analyzed exposure data.";
    displayName: 'Emit Datom Entry';
    modifiedEntities: {
      DatomEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: emitDatomEntry.ParamsDefinition;
    rid: 'ri.action.emit-datom-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'emit-datom-entry';

    signatures: emitDatomEntry.Signatures;
  };
  apiName: 'emitDatomEntry';
  type: 'action';
  unsanitizedApiName: 'emit-datom-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const emitDatomEntry: emitDatomEntry = {
  apiName: 'emitDatomEntry',
  type: 'action',
  unsanitizedApiName: 'emit-datom-entry',
  osdkMetadata: $osdkMetadata,
};
