import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attestCemeteryLand {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dedicationDate: {
      displayName: 'DedicationDate';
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
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    maintenanceCovenantActive: {
      displayName: 'MaintenanceCovenantActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    occupiedPlots: {
      displayName: 'OccupiedPlots';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    parcelDesignation: {
      displayName: 'ParcelDesignation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalPlots: {
      displayName: 'TotalPlots';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Create or update a cemetery land attestation record, verifying parcel boundaries and activating the perpetual maintenance covenant.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dedicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuingAuthority?: ActionParam.PrimitiveType<'string'> | null;

    readonly maintenanceCovenantActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly occupiedPlots?: ActionParam.PrimitiveType<'integer'> | null;

    readonly parcelDesignation: ActionParam.PrimitiveType<'string'>;

    readonly totalPlots: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a cemetery land attestation record, verifying parcel boundaries and activating the perpetual maintenance covenant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attestCemeteryLand.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attestCemeteryLand.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a cemetery land attestation record, verifying parcel boundaries and activating the perpetual maintenance covenant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dedicationDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [issuingAuthority]
 * @param {ActionParam.PrimitiveType<"boolean">} [maintenanceCovenantActive]
 * @param {ActionParam.PrimitiveType<"integer">} [occupiedPlots]
 * @param {ActionParam.PrimitiveType<"string">} parcelDesignation
 * @param {ActionParam.PrimitiveType<"integer">} totalPlots
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attestCemeteryLand extends ActionDefinition<attestCemeteryLand.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attestCemeteryLand';
    description: 'Create or update a cemetery land attestation record, verifying parcel boundaries and activating the perpetual maintenance covenant.';
    displayName: 'Attest Cemetery Land';
    modifiedEntities: {
      CemeteryLandAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: attestCemeteryLand.ParamsDefinition;
    rid: 'ri.action.attest-cemetery-land';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attest-cemetery-land';

    signatures: attestCemeteryLand.Signatures;
  };
  apiName: 'attestCemeteryLand';
  type: 'action';
  unsanitizedApiName: 'attest-cemetery-land';
  osdkMetadata: typeof $osdkMetadata;
}

export const attestCemeteryLand: attestCemeteryLand = {
  apiName: 'attestCemeteryLand',
  type: 'action',
  unsanitizedApiName: 'attest-cemetery-land',
  osdkMetadata: $osdkMetadata,
};
