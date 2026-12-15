import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace mintMemorialNft {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crossDoctrinalEndorsed: {
      displayName: 'CrossDoctrinalEndorsed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    deceasedNameRomaji: {
      displayName: 'DeceasedNameRomaji';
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
    memorialTokenUri: {
      displayName: 'MemorialTokenUri';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    mintPairId: {
      displayName: 'MintPairId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    mintTimestamp: {
      displayName: 'MintTimestamp';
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
   * Initiate the musubi.funeral_ceremony tight mint pair to create a memorial NFT attestation for a deceased individual.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crossDoctrinalEndorsed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly deceasedNameRomaji: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly memorialTokenUri?: ActionParam.PrimitiveType<'string'> | null;

    readonly mintPairId: ActionParam.PrimitiveType<'string'>;

    readonly mintTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate the musubi.funeral_ceremony tight mint pair to create a memorial NFT attestation for a deceased individual.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: mintMemorialNft.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<mintMemorialNft.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate the musubi.funeral_ceremony tight mint pair to create a memorial NFT attestation for a deceased individual.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [crossDoctrinalEndorsed]
 * @param {ActionParam.PrimitiveType<"string">} deceasedNameRomaji
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [memorialTokenUri]
 * @param {ActionParam.PrimitiveType<"string">} mintPairId
 * @param {ActionParam.PrimitiveType<"timestamp">} mintTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface mintMemorialNft extends ActionDefinition<mintMemorialNft.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'mintMemorialNft';
    description: 'Initiate the musubi.funeral_ceremony tight mint pair to create a memorial NFT attestation for a deceased individual.';
    displayName: 'Mint Memorial NFT';
    modifiedEntities: {
      MemorialNftAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: mintMemorialNft.ParamsDefinition;
    rid: 'ri.action.mint-memorial-nft';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mint-memorial-nft';

    signatures: mintMemorialNft.Signatures;
  };
  apiName: 'mintMemorialNft';
  type: 'action';
  unsanitizedApiName: 'mint-memorial-nft';
  osdkMetadata: typeof $osdkMetadata;
}

export const mintMemorialNft: mintMemorialNft = {
  apiName: 'mintMemorialNft',
  type: 'action',
  unsanitizedApiName: 'mint-memorial-nft',
  osdkMetadata: $osdkMetadata,
};
