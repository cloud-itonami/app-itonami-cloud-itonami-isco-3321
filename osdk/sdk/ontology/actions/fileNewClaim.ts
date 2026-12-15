import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileNewClaim {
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
   * Creates a new claim record and initiates the intake state transition in the brokerage actor.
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
     * Creates a new claim record and initiates the intake state transition in the brokerage actor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileNewClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileNewClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new claim record and initiates the intake state transition in the brokerage actor.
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
export interface fileNewClaim extends ActionDefinition<fileNewClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileNewClaim';
    description: 'Creates a new claim record and initiates the intake state transition in the brokerage actor.';
    displayName: 'File New Claim';
    modifiedEntities: {
      ClaimRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: fileNewClaim.ParamsDefinition;
    rid: 'ri.action.file-new-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-new-claim';

    signatures: fileNewClaim.Signatures;
  };
  apiName: 'fileNewClaim';
  type: 'action';
  unsanitizedApiName: 'file-new-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileNewClaim: fileNewClaim = {
  apiName: 'fileNewClaim',
  type: 'action',
  unsanitizedApiName: 'file-new-claim',
  osdkMetadata: $osdkMetadata,
};
