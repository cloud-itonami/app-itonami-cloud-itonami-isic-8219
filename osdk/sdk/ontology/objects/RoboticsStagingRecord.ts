import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ServiceJob } from './ServiceJob.js';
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

export namespace RoboticsStagingRecord {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'equipmentId'
    | 'errorCount'
    | 'executionMode'
    | 'governanceStatus'
    | 'jobId'
    | 'operatorId'
    | 'stagedAt'
    | 'stagingId'
    | 'throughputRate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly parentJob: $SingleLinkAccessor<ServiceJob>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'EquipmentId'
     */
    readonly equipmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ErrorCount'
     */
    readonly errorCount: $PropType['integer'] | undefined;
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
     *   display name: 'JobId'
     */
    readonly jobId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorId'
     */
    readonly operatorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StagedAt'
     */
    readonly stagedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StagingId'
     */
    readonly stagingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ThroughputRate'
     */
    readonly throughputRate: $PropType['double'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RoboticsStagingRecord, RoboticsStagingRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RoboticsStagingRecord.Props = keyof RoboticsStagingRecord.Props,
  > = $Osdk.Instance<RoboticsStagingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RoboticsStagingRecord.Props = keyof RoboticsStagingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RoboticsStagingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RoboticsStagingRecord';
  primaryKeyApiName: 'stagingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RoboticsStagingRecord.ObjectSet;
    props: RoboticsStagingRecord.Props;
    linksType: RoboticsStagingRecord.Links;
    strictProps: RoboticsStagingRecord.StrictProps;
    requiredProps: 'stagingId';
    apiName: 'RoboticsStagingRecord';
    description: 'A record of robotic-assisted photocopying, printing, or finishing operations staged for a service job, including equipment state and throughput metrics.';
    displayName: 'Robotics Staging Record';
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
      parentJob: $ObjectMetadata.Link<ServiceJob, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stagingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EquipmentId'
       */
      equipmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ErrorCount'
       */
      errorCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'JobId'
       */
      jobId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorId'
       */
      operatorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StagedAt'
       */
      stagedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StagingId'
       */
      stagingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThroughputRate'
       */
      throughputRate: $PropertyDef<'double', 'nullable', 'single'>;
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
    rid: 'ri.RoboticsStagingRecord';
    status: 'ACTIVE';
    titleProperty: 'stagingId';
    type: 'object';
    visibility: undefined;
  };
}

export const RoboticsStagingRecord = {
  type: 'object',
  apiName: 'RoboticsStagingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stagingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RoboticsStagingRecord',
  },
} satisfies RoboticsStagingRecord & { internalDoNotUseMetadata: { rid: string } } as RoboticsStagingRecord;
