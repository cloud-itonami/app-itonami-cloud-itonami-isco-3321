import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitClaimDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimAmount: {
      displayName: 'ClaimAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    claimNumber: {
      displayName: 'ClaimNumber';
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
    incidentDate: {
      displayName: 'IncidentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    status: {
      displayName: 'Status';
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
   * Finalizes a claim decision when the governor approves and the :ok? predicate is satisfied.
   */
  export interface Params {
    readonly claimAmount: ActionParam.PrimitiveType<'double'>;

    readonly claimNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incidentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly isEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes a claim decision when the governor approves and the :ok? predicate is satisfied.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitClaimDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitClaimDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes a claim decision when the governor approves and the :ok? predicate is satisfied.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} claimAmount
 * @param {ActionParam.PrimitiveType<"string">} claimNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} incidentDate
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalated]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitClaimDecision extends ActionDefinition<commitClaimDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitClaimDecision';
    description: 'Finalizes a claim decision when the governor approves and the :ok? predicate is satisfied.';
    displayName: 'Commit Claim Decision';
    modifiedEntities: {
      ClaimRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: commitClaimDecision.ParamsDefinition;
    rid: 'ri.action.commit-claim-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-claim-decision';

    signatures: commitClaimDecision.Signatures;
  };
  apiName: 'commitClaimDecision';
  type: 'action';
  unsanitizedApiName: 'commit-claim-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitClaimDecision: commitClaimDecision = {
  apiName: 'commitClaimDecision',
  type: 'action',
  unsanitizedApiName: 'commit-claim-decision',
  osdkMetadata: $osdkMetadata,
};
