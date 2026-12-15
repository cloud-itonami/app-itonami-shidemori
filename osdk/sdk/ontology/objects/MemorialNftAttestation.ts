import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CemeteryLandAttestation } from './CemeteryLandAttestation.js';
import type { ExternalMortuaryEngagement } from './ExternalMortuaryEngagement.js';
import type { ChinkonRemembranceAttestation } from './ChinkonRemembranceAttestation.js';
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

export namespace MemorialNftAttestation {
  export type PropertyKeys =
    | 'createdAt'
    | 'crossDoctrinalEndorsed'
    | 'deceasedNameRomaji'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'memorialTokenUri'
    | 'mintPairId'
    | 'mintTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly cemeteryTract: $SingleLinkAccessor<CemeteryLandAttestation>;
    readonly ceremonyRecord: $SingleLinkAccessor<ChinkonRemembranceAttestation>;
    readonly engagements: ExternalMortuaryEngagement.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CrossDoctrinalEndorsed'
     */
    readonly crossDoctrinalEndorsed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeceasedNameRomaji'
     */
    readonly deceasedNameRomaji: $PropType['string'] | undefined;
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
     *   display name: 'MemorialTokenUri'
     */
    readonly memorialTokenUri: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MintPairId'
     */
    readonly mintPairId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MintTimestamp'
     */
    readonly mintTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MemorialNftAttestation, MemorialNftAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MemorialNftAttestation.Props = keyof MemorialNftAttestation.Props,
  > = $Osdk.Instance<MemorialNftAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MemorialNftAttestation.Props = keyof MemorialNftAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MemorialNftAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MemorialNftAttestation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MemorialNftAttestation.ObjectSet;
    props: MemorialNftAttestation.Props;
    linksType: MemorialNftAttestation.Links;
    strictProps: MemorialNftAttestation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MemorialNftAttestation';
    description: 'On-chain memorial NFT record minted through the musubi.funeral_ceremony tight pair, linking a deceased individual to a permanent digital memorial.';
    displayName: 'Memorial NFT Attestation';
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
      cemeteryTract: $ObjectMetadata.Link<CemeteryLandAttestation, false>;
      ceremonyRecord: $ObjectMetadata.Link<ChinkonRemembranceAttestation, false>;
      engagements: $ObjectMetadata.Link<ExternalMortuaryEngagement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CrossDoctrinalEndorsed'
       */
      crossDoctrinalEndorsed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeceasedNameRomaji'
       */
      deceasedNameRomaji: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'MemorialTokenUri'
       */
      memorialTokenUri: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MintPairId'
       */
      mintPairId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MintTimestamp'
       */
      mintTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.MemorialNftAttestation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MemorialNftAttestation = {
  type: 'object',
  apiName: 'MemorialNftAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MemorialNftAttestation',
  },
} satisfies MemorialNftAttestation & { internalDoNotUseMetadata: { rid: string } } as MemorialNftAttestation;
