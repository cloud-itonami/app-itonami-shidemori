import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MemorialNftAttestation } from './MemorialNftAttestation.js';
import type { SuccessionHandoffRecord } from './SuccessionHandoffRecord.js';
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

export namespace CemeteryLandAttestation {
  export type PropertyKeys =
    | 'createdAt'
    | 'dedicationDate'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'issuingAuthority'
    | 'maintenanceCovenantActive'
    | 'occupiedPlots'
    | 'parcelDesignation'
    | 'totalPlots'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly handoffRecord: $SingleLinkAccessor<SuccessionHandoffRecord>;
    readonly memorialRecords: MemorialNftAttestation.ObjectSet;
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
     *   display name: 'DedicationDate'
     */
    readonly dedicationDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'IssuingAuthority'
     */
    readonly issuingAuthority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaintenanceCovenantActive'
     */
    readonly maintenanceCovenantActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccupiedPlots'
     */
    readonly occupiedPlots: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ParcelDesignation'
     */
    readonly parcelDesignation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalPlots'
     */
    readonly totalPlots: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CemeteryLandAttestation, CemeteryLandAttestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CemeteryLandAttestation.Props = keyof CemeteryLandAttestation.Props,
  > = $Osdk.Instance<CemeteryLandAttestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CemeteryLandAttestation.Props = keyof CemeteryLandAttestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CemeteryLandAttestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CemeteryLandAttestation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CemeteryLandAttestation.ObjectSet;
    props: CemeteryLandAttestation.Props;
    linksType: CemeteryLandAttestation.Links;
    strictProps: CemeteryLandAttestation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CemeteryLandAttestation';
    description: 'Waqf-equivalent cemetery land record attesting to the dedication, boundaries, and perpetual maintenance covenant of a burial ground under the shidemori substrate.';
    displayName: 'Cemetery Land Attestation';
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
      handoffRecord: $ObjectMetadata.Link<SuccessionHandoffRecord, false>;
      memorialRecords: $ObjectMetadata.Link<MemorialNftAttestation, true>;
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
       *   display name: 'DedicationDate'
       */
      dedicationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IssuingAuthority'
       */
      issuingAuthority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaintenanceCovenantActive'
       */
      maintenanceCovenantActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccupiedPlots'
       */
      occupiedPlots: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ParcelDesignation'
       */
      parcelDesignation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalPlots'
       */
      totalPlots: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.CemeteryLandAttestation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CemeteryLandAttestation = {
  type: 'object',
  apiName: 'CemeteryLandAttestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CemeteryLandAttestation',
  },
} satisfies CemeteryLandAttestation & { internalDoNotUseMetadata: { rid: string } } as CemeteryLandAttestation;
