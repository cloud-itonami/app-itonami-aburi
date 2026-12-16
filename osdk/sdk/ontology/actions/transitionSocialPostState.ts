import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace transitionSocialPostState {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    postFlaggedForReview: {
      displayName: 'PostFlaggedForReview';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    postState: {
      displayName: 'PostState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    postTransitionedAt: {
      displayName: 'PostTransitionedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    postVisibility: {
      displayName: 'PostVisibility';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Advance the social post state machine to the next valid state, enforcing transition rules defined in the state machine.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly postFlaggedForReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly postState: ActionParam.PrimitiveType<'string'>;

    readonly postTransitionedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly postVisibility: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advance the social post state machine to the next valid state, enforcing transition rules defined in the state machine.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: transitionSocialPostState.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<transitionSocialPostState.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advance the social post state machine to the next valid state, enforcing transition rules defined in the state machine.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"boolean">} [postFlaggedForReview]
 * @param {ActionParam.PrimitiveType<"string">} postState
 * @param {ActionParam.PrimitiveType<"timestamp">} postTransitionedAt
 * @param {ActionParam.PrimitiveType<"string">} postVisibility
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface transitionSocialPostState extends ActionDefinition<transitionSocialPostState.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'transitionSocialPostState';
    description: 'Advance the social post state machine to the next valid state, enforcing transition rules defined in the state machine.';
    displayName: 'Transition Social Post State';
    modifiedEntities: {
      SocialPostExposure: {
        created: true;
        modified: false;
      };
    };
    parameters: transitionSocialPostState.ParamsDefinition;
    rid: 'ri.action.transition-social-post-state';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'transition-social-post-state';

    signatures: transitionSocialPostState.Signatures;
  };
  apiName: 'transitionSocialPostState';
  type: 'action';
  unsanitizedApiName: 'transition-social-post-state';
  osdkMetadata: typeof $osdkMetadata;
}

export const transitionSocialPostState: transitionSocialPostState = {
  apiName: 'transitionSocialPostState',
  type: 'action',
  unsanitizedApiName: 'transition-social-post-state',
  osdkMetadata: $osdkMetadata,
};
