import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace placeHardHold {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentState: {
      displayName: 'CurrentState';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isHardHold: {
      displayName: 'IsHardHold';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastTransition: {
      displayName: 'LastTransition';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    transitionCount: {
      displayName: 'TransitionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Forces the actor into a hard hold state that blocks all further transitions until manually released.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentState: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHardHold?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastTransition: ActionParam.PrimitiveType<'timestamp'>;

    readonly transitionCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Forces the actor into a hard hold state that blocks all further transitions until manually released.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: placeHardHold.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<placeHardHold.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Forces the actor into a hard hold state that blocks all further transitions until manually released.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentState
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHardHold]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastTransition
 * @param {ActionParam.PrimitiveType<"integer">} transitionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface placeHardHold extends ActionDefinition<placeHardHold.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'placeHardHold';
    description: 'Forces the actor into a hard hold state that blocks all further transitions until manually released.';
    displayName: 'Place Hard Hold';
    modifiedEntities: {
      BrokerageActor: {
        created: true;
        modified: false;
      };
    };
    parameters: placeHardHold.ParamsDefinition;
    rid: 'ri.action.place-hard-hold';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'place-hard-hold';

    signatures: placeHardHold.Signatures;
  };
  apiName: 'placeHardHold';
  type: 'action';
  unsanitizedApiName: 'place-hard-hold';
  osdkMetadata: typeof $osdkMetadata;
}

export const placeHardHold: placeHardHold = {
  apiName: 'placeHardHold',
  type: 'action',
  unsanitizedApiName: 'place-hard-hold',
  osdkMetadata: $osdkMetadata,
};
