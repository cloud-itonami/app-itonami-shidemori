import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MemorialNftAttestation } from './MemorialNftAttestation.js';
import type { SilenShidemoriReview } from './SilenShidemoriReview.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ChinkonRemembranceAttestation {
  export type PropertyKeys =
    | 'ceremonyDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'griefSupportLinked'
    | 'officiatingActor'
    | 'participantCount'
    | 'remembranceTextSummary'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly memorials: MemorialNftAttestation.ObjectSet;
    readonly reviewRecord: $SingleLinkAccessor<SilenShidemoriReview>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CeremonyDate'
     */
    readonly ceremonyDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GriefSupportLinked'
     */
    readonly griefSupportLinked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfficiatingActor'
     */
    readonly officiatingActor: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParticipantCount'
     */
    readonly participantCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RemembranceTextSummary'
     */
    readonly remembranceTextSummary: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    ChinkonRemembranceAttestation,
    ChinkonRemembranceAttestation.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChinkonRemembranceAttestation.Props = keyof ChinkonRemembranceAttestation.Props,
  > = $Osdk.Instance<ChinkonRemembranceAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ChinkonRemembranceAttestation.Props = keyof ChinkonRemembranceAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ChinkonRemembranceAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ChinkonRemembranceAttestation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ChinkonRemembranceAttestation.ObjectSet;
    props: ChinkonRemembranceAttestation.Props;
    linksType: ChinkonRemembranceAttestation.Links;
    strictProps: ChinkonRemembranceAttestation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ChinkonRemembranceAttestation';
    description: 'Record of a chinkon (鎮魂) remembrance ceremony attestation, documenting the spiritual transition rite and its associated memorial activities.';
    displayName: 'Chinkon Remembrance Attestation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      memorials: $ObjectMetadata.Link<MemorialNftAttestation, true>;
      reviewRecord: $ObjectMetadata.Link<SilenShidemoriReview, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CeremonyDate'
       */
      ceremonyDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GriefSupportLinked'
       */
      griefSupportLinked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfficiatingActor'
       */
      officiatingActor: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParticipantCount'
       */
      participantCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RemembranceTextSummary'
       */
      remembranceTextSummary: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ChinkonRemembranceAttestation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ChinkonRemembranceAttestation = {
  type: 'object',
  apiName: 'ChinkonRemembranceAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ChinkonRemembranceAttestation',
  },
} satisfies ChinkonRemembranceAttestation & {
  internalDoNotUseMetadata: { rid: string };
} as ChinkonRemembranceAttestation;
