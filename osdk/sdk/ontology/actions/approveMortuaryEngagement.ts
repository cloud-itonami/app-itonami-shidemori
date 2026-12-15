import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveMortuaryEngagement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    engagementEnd: {
      displayName: 'EngagementEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    engagementReference: {
      displayName: 'EngagementReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    engagementStart: {
      displayName: 'EngagementStart';
      multiplicity: false;
      nullable: true;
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
    fundAllocationAmount: {
      displayName: 'FundAllocationAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicFundDisbursementApproved: {
      displayName: 'PublicFundDisbursementApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    serviceScope: {
      displayName: 'ServiceScope';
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
   * Approve a Public Fund disbursement for an external mortuary engagement under the toritate framework.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly engagementReference: ActionParam.PrimitiveType<'string'>;

    readonly engagementStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fundAllocationAmount: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly publicFundDisbursementApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly serviceScope: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a Public Fund disbursement for an external mortuary engagement under the toritate framework.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveMortuaryEngagement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveMortuaryEngagement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve a Public Fund disbursement for an external mortuary engagement under the toritate framework.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [engagementEnd]
 * @param {ActionParam.PrimitiveType<"string">} engagementReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [engagementStart]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} fundAllocationAmount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [publicFundDisbursementApproved]
 * @param {ActionParam.PrimitiveType<"string">} serviceScope
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveMortuaryEngagement extends ActionDefinition<approveMortuaryEngagement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveMortuaryEngagement';
    description: 'Approve a Public Fund disbursement for an external mortuary engagement under the toritate framework.';
    displayName: 'Approve Mortuary Engagement';
    modifiedEntities: {
      ExternalMortuaryEngagement: {
        created: true;
        modified: false;
      };
    };
    parameters: approveMortuaryEngagement.ParamsDefinition;
    rid: 'ri.action.approve-mortuary-engagement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-mortuary-engagement';

    signatures: approveMortuaryEngagement.Signatures;
  };
  apiName: 'approveMortuaryEngagement';
  type: 'action';
  unsanitizedApiName: 'approve-mortuary-engagement';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveMortuaryEngagement: approveMortuaryEngagement = {
  apiName: 'approveMortuaryEngagement',
  type: 'action',
  unsanitizedApiName: 'approve-mortuary-engagement',
  osdkMetadata: $osdkMetadata,
};
