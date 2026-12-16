import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordChinkonCeremony {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ceremonyDate: {
      displayName: 'CeremonyDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    griefSupportActorRef: {
      displayName: 'GriefSupportActorRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    memorialPublicationFlag: {
      displayName: 'MemorialPublicationFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    officiatingPriestName: {
      displayName: 'OfficiatingPriestName';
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
   * Record a chinkon (鎮魂) ceremony attestation, coordinating with musubi.funeral_ceremony and kokoro.grief_support cross-actor references.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ceremonyDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deceasedNameRomaji: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly griefSupportActorRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly memorialPublicationFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly officiatingPriestName: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a chinkon (鎮魂) ceremony attestation, coordinating with musubi.funeral_ceremony and kokoro.grief_support cross-actor references.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordChinkonCeremony.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordChinkonCeremony.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a chinkon (鎮魂) ceremony attestation, coordinating with musubi.funeral_ceremony and kokoro.grief_support cross-actor references.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} ceremonyDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deceasedNameRomaji
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [griefSupportActorRef]
 * @param {ActionParam.PrimitiveType<"boolean">} [memorialPublicationFlag]
 * @param {ActionParam.PrimitiveType<"string">} officiatingPriestName
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordChinkonCeremony extends ActionDefinition<recordChinkonCeremony.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordChinkonCeremony';
    description: 'Record a chinkon (鎮魂) ceremony attestation, coordinating with musubi.funeral_ceremony and kokoro.grief_support cross-actor references.';
    displayName: 'Record Chinkon Ceremony';
    modifiedEntities: {
      ChinkonRemembranceAttestation: {
        created: true;
        modified: false;
      };
    };
    parameters: recordChinkonCeremony.ParamsDefinition;
    rid: 'ri.action.record-chinkon-ceremony';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-chinkon-ceremony';

    signatures: recordChinkonCeremony.Signatures;
  };
  apiName: 'recordChinkonCeremony';
  type: 'action';
  unsanitizedApiName: 'record-chinkon-ceremony';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordChinkonCeremony: recordChinkonCeremony = {
  apiName: 'recordChinkonCeremony',
  type: 'action',
  unsanitizedApiName: 'record-chinkon-ceremony',
  osdkMetadata: $osdkMetadata,
};
