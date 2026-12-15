import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MemorialNftAttestation } from './MemorialNftAttestation.js';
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

export namespace ExternalMortuaryEngagement {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'engagementEnd'
    | 'engagementReference'
    | 'engagementStart'
    | 'entityId'
    | 'executionMode'
    | 'fundAllocationAmount'
    | 'governanceStatus'
    | 'publicFundDisbursementApproved'
    | 'serviceScope'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly memorialRecord: $SingleLinkAccessor<MemorialNftAttestation>;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngagementEnd'
     */
    readonly engagementEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngagementReference'
     */
    readonly engagementReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EngagementStart'
     */
    readonly engagementStart: $PropType['timestamp'] | undefined;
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
     *   display name: 'FundAllocationAmount'
     */
    readonly fundAllocationAmount: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicFundDisbursementApproved'
     */
    readonly publicFundDisbursementApproved: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceScope'
     */
    readonly serviceScope: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ExternalMortuaryEngagement, ExternalMortuaryEngagement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExternalMortuaryEngagement.Props = keyof ExternalMortuaryEngagement.Props,
  > = $Osdk.Instance<ExternalMortuaryEngagement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExternalMortuaryEngagement.Props = keyof ExternalMortuaryEngagement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ExternalMortuaryEngagement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ExternalMortuaryEngagement';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ExternalMortuaryEngagement.ObjectSet;
    props: ExternalMortuaryEngagement.Props;
    linksType: ExternalMortuaryEngagement.Links;
    strictProps: ExternalMortuaryEngagement.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ExternalMortuaryEngagement';
    description: 'Contractual engagement record for mortuary services provided by external parties under the toritate cemetery maintenance and Public Fund framework.';
    displayName: 'External Mortuary Engagement';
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
      memorialRecord: $ObjectMetadata.Link<MemorialNftAttestation, false>;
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngagementEnd'
       */
      engagementEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngagementReference'
       */
      engagementReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EngagementStart'
       */
      engagementStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FundAllocationAmount'
       */
      fundAllocationAmount: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicFundDisbursementApproved'
       */
      publicFundDisbursementApproved: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceScope'
       */
      serviceScope: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ExternalMortuaryEngagement';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ExternalMortuaryEngagement = {
  type: 'object',
  apiName: 'ExternalMortuaryEngagement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ExternalMortuaryEngagement',
  },
} satisfies ExternalMortuaryEngagement & { internalDoNotUseMetadata: { rid: string } } as ExternalMortuaryEngagement;
