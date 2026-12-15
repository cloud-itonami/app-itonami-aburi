import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IdentityProfile } from './IdentityProfile.js';
import type { DatomEntry } from './DatomEntry.js';
import type { CoverageReport } from './CoverageReport.js';
import type { SeedTrackerExposure } from './SeedTrackerExposure.js';
import type { SocialPostExposure } from './SocialPostExposure.js';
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

export namespace ExposureRecord {
  export type PropertyKeys =
    | 'catalogueReference'
    | 'consentScope'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'exposureType'
    | 'governanceStatus'
    | 'isConsented'
    | 'observedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coverageReport: $SingleLinkAccessor<CoverageReport>;
    readonly datomEntries: DatomEntry.ObjectSet;
    readonly identityProfile: $SingleLinkAccessor<IdentityProfile>;
    readonly seedTrackerExposure: $SingleLinkAccessor<SeedTrackerExposure>;
    readonly socialPostExposures: $SingleLinkAccessor<SocialPostExposure>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CatalogueReference'
     */
    readonly catalogueReference: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsentScope'
     */
    readonly consentScope: $PropType['string'] | undefined;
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
     *   display name: 'ExposureType'
     */
    readonly exposureType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsConsented'
     */
    readonly isConsented: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservedAt'
     */
    readonly observedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ExposureRecord, ExposureRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExposureRecord.Props = keyof ExposureRecord.Props,
  > = $Osdk.Instance<ExposureRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExposureRecord.Props = keyof ExposureRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ExposureRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ExposureRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ExposureRecord.ObjectSet;
    props: ExposureRecord.Props;
    linksType: ExposureRecord.Links;
    strictProps: ExposureRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ExposureRecord';
    description: 'A single tracking exposure event derived from a consented local export, capturing the structure of what was observed without storing raw identifiers.';
    displayName: 'Exposure Record';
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
      coverageReport: $ObjectMetadata.Link<CoverageReport, false>;
      datomEntries: $ObjectMetadata.Link<DatomEntry, true>;
      identityProfile: $ObjectMetadata.Link<IdentityProfile, false>;
      seedTrackerExposure: $ObjectMetadata.Link<SeedTrackerExposure, false>;
      socialPostExposures: $ObjectMetadata.Link<SocialPostExposure, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CatalogueReference'
       */
      catalogueReference: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsentScope'
       */
      consentScope: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExposureType'
       */
      exposureType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConsented'
       */
      isConsented: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservedAt'
       */
      observedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ExposureRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ExposureRecord = {
  type: 'object',
  apiName: 'ExposureRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ExposureRecord',
  },
} satisfies ExposureRecord & { internalDoNotUseMetadata: { rid: string } } as ExposureRecord;
