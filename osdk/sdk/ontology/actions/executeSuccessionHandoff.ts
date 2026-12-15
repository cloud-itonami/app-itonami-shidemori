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
    chainComplete: {
      displayName: 'ChainComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    handoffSequence: {
      displayName: 'HandoffSequence';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    handoffTimestamp: {
      displayName: 'HandoffTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    inheritanceChainId: {
      displayName: 'InheritanceChainId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    transferType: {
      displayName: 'TransferType';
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
   * Record a chigiri.inheritanceChain succession handoff transferring cemetery rights or memorial stewardship.
   */
  export interface Params {
    readonly chainComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoffSequence: ActionParam.PrimitiveType<'integer'>;

    readonly handoffTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly inheritanceChainId?: ActionParam.PrimitiveType<'string'> | null;

    readonly transferType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a chigiri.inheritanceChain succession handoff transferring cemetery rights or memorial stewardship.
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
 * Record a chigiri.inheritanceChain succession handoff transferring cemetery rights or memorial stewardship.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [chainComplete]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} handoffSequence
 * @param {ActionParam.PrimitiveType<"timestamp">} handoffTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [inheritanceChainId]
 * @param {ActionParam.PrimitiveType<"string">} transferType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeSuccessionHandoff extends ActionDefinition<executeSuccessionHandoff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeSuccessionHandoff';
    description: 'Record a chigiri.inheritanceChain succession handoff transferring cemetery rights or memorial stewardship.';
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
