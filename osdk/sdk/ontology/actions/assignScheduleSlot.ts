import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignScheduleSlot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedEquipmentId: {
      displayName: 'AssignedEquipmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    assignedOperatorId: {
      displayName: 'AssignedOperatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isRecurring: {
      displayName: 'IsRecurring';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    slotEnd: {
      displayName: 'SlotEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    slotStart: {
      displayName: 'SlotStart';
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
   * Creates a time-slot allocation for a service job, assigning an operator and equipment to a specific time window.
   */
  export interface Params {
    readonly assignedEquipmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly assignedOperatorId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRecurring?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jobId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly slotEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly slotStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a time-slot allocation for a service job, assigning an operator and equipment to a specific time window.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignScheduleSlot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignScheduleSlot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a time-slot allocation for a service job, assigning an operator and equipment to a specific time window.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assignedEquipmentId]
 * @param {ActionParam.PrimitiveType<"string">} assignedOperatorId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRecurring]
 * @param {ActionParam.PrimitiveType<"string">} [jobId]
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"timestamp">} slotEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} slotStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignScheduleSlot extends ActionDefinition<assignScheduleSlot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignScheduleSlot';
    description: 'Creates a time-slot allocation for a service job, assigning an operator and equipment to a specific time window.';
    displayName: 'Assign Schedule Slot';
    modifiedEntities: {
      ServiceSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: assignScheduleSlot.ParamsDefinition;
    rid: 'ri.action.assign-schedule-slot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-schedule-slot';

    signatures: assignScheduleSlot.Signatures;
  };
  apiName: 'assignScheduleSlot';
  type: 'action';
  unsanitizedApiName: 'assign-schedule-slot';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignScheduleSlot: assignScheduleSlot = {
  apiName: 'assignScheduleSlot',
  type: 'action',
  unsanitizedApiName: 'assign-schedule-slot',
  osdkMetadata: $osdkMetadata,
};
