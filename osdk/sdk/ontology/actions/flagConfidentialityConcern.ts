import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagConfidentialityConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jobType: {
      displayName: 'JobType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pageCount: {
      displayName: 'PageCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    patronName: {
      displayName: 'PatronName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Sets the confidentiality flag on a service job, triggering special handling protocols and recording the action in the audit ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jobId: ActionParam.PrimitiveType<'string'>;

    readonly jobType: ActionParam.PrimitiveType<'string'>;

    readonly pageCount: ActionParam.PrimitiveType<'integer'>;

    readonly patronName: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets the confidentiality flag on a service job, triggering special handling protocols and recording the action in the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagConfidentialityConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagConfidentialityConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the confidentiality flag on a service job, triggering special handling protocols and recording the action in the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jobId
 * @param {ActionParam.PrimitiveType<"string">} jobType
 * @param {ActionParam.PrimitiveType<"integer">} pageCount
 * @param {ActionParam.PrimitiveType<"string">} patronName
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [urgencyLevel]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagConfidentialityConcern extends ActionDefinition<flagConfidentialityConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagConfidentialityConcern';
    description: 'Sets the confidentiality flag on a service job, triggering special handling protocols and recording the action in the audit ledger.';
    displayName: 'Flag Confidentiality Concern';
    modifiedEntities: {
      ServiceJob: {
        created: true;
        modified: false;
      };
    };
    parameters: flagConfidentialityConcern.ParamsDefinition;
    rid: 'ri.action.flag-confidentiality-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-confidentiality-concern';

    signatures: flagConfidentialityConcern.Signatures;
  };
  apiName: 'flagConfidentialityConcern';
  type: 'action';
  unsanitizedApiName: 'flag-confidentiality-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagConfidentialityConcern: flagConfidentialityConcern = {
  apiName: 'flagConfidentialityConcern',
  type: 'action',
  unsanitizedApiName: 'flag-confidentiality-concern',
  osdkMetadata: $osdkMetadata,
};
