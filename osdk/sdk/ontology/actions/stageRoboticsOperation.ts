import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace stageRoboticsOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    equipmentId: {
      displayName: 'EquipmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    errorCount: {
      displayName: 'ErrorCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    stagedAt: {
      displayName: 'StagedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    stagingId: {
      displayName: 'StagingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    throughputRate: {
      displayName: 'ThroughputRate';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Initiates a robotics-assisted staging record for a service job, assigns equipment and operator, and begins throughput monitoring.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly equipmentId: ActionParam.PrimitiveType<'string'>;

    readonly errorCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jobId?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly stagedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly stagingId: ActionParam.PrimitiveType<'string'>;

    readonly throughputRate: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a robotics-assisted staging record for a service job, assigns equipment and operator, and begins throughput monitoring.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: stageRoboticsOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<stageRoboticsOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a robotics-assisted staging record for a service job, assigns equipment and operator, and begins throughput monitoring.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} equipmentId
 * @param {ActionParam.PrimitiveType<"integer">} errorCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [jobId]
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [stagedAt]
 * @param {ActionParam.PrimitiveType<"string">} stagingId
 * @param {ActionParam.PrimitiveType<"double">} throughputRate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface stageRoboticsOperation extends ActionDefinition<stageRoboticsOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'stageRoboticsOperation';
    description: 'Initiates a robotics-assisted staging record for a service job, assigns equipment and operator, and begins throughput monitoring.';
    displayName: 'Stage Robotics Operation';
    modifiedEntities: {
      RoboticsStagingRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: stageRoboticsOperation.ParamsDefinition;
    rid: 'ri.action.stage-robotics-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'stage-robotics-operation';

    signatures: stageRoboticsOperation.Signatures;
  };
  apiName: 'stageRoboticsOperation';
  type: 'action';
  unsanitizedApiName: 'stage-robotics-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const stageRoboticsOperation: stageRoboticsOperation = {
  apiName: 'stageRoboticsOperation',
  type: 'action',
  unsanitizedApiName: 'stage-robotics-operation',
  osdkMetadata: $osdkMetadata,
};
