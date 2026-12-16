import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeSuccessionHandoff {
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
    crossActorPairStatus: {
      displayName: 'CrossActorPairStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    handoffReference: {
      displayName: 'HandoffReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handoffTimestamp: {
      displayName: 'HandoffTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    predecessorNameRomaji: {
      displayName: 'PredecessorNameRomaji';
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
    successorNameRomaji: {
      displayName: 'SuccessorNameRomaji';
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
   * Execute an inheritance chain succession handoff coordinated with chigiri.inheritanceChain under the TIGHT succession handoff pair protocol.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crossActorPairStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoffReference: ActionParam.PrimitiveType<'string'>;

    readonly handoffTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly predecessorNameRomaji: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly successorNameRomaji: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute an inheritance chain succession handoff coordinated with chigiri.inheritanceChain under the TIGHT succession handoff pair protocol.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeSuccessionHandoff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeSuccessionHandoff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute an inheritance chain succession handoff coordinated with chigiri.inheritanceChain under the TIGHT succession handoff pair protocol.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [crossActorPairStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} handoffReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [handoffTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} predecessorNameRomaji
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} successorNameRomaji
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeSuccessionHandoff extends ActionDefinition<executeSuccessionHandoff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeSuccessionHandoff';
    description: 'Execute an inheritance chain succession handoff coordinated with chigiri.inheritanceChain under the TIGHT succession handoff pair protocol.';
    displayName: 'Execute Succession Handoff';
    modifiedEntities: {
      SuccessionHandoffRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: executeSuccessionHandoff.ParamsDefinition;
    rid: 'ri.action.execute-succession-handoff';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-succession-handoff';

    signatures: executeSuccessionHandoff.Signatures;
  };
  apiName: 'executeSuccessionHandoff';
  type: 'action';
  unsanitizedApiName: 'execute-succession-handoff';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeSuccessionHandoff: executeSuccessionHandoff = {
  apiName: 'executeSuccessionHandoff',
  type: 'action',
  unsanitizedApiName: 'execute-succession-handoff',
  osdkMetadata: $osdkMetadata,
};
