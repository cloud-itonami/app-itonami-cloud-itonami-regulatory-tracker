import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace invokeGovernorCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkResult: {
      displayName: 'CheckResult';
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
    diagnosticMessage: {
      displayName: 'DiagnosticMessage';
      multiplicity: false;
      nullable: true;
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
    invokedAt: {
      displayName: 'InvokedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    invokingActor: {
      displayName: 'InvokingActor';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isBlocking: {
      displayName: 'IsBlocking';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Invoke the regulatory tracker core governor check against a submission, recording the result for the calling actor's own governor to consume.
   */
  export interface Params {
    readonly checkResult: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly diagnosticMessage?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly invokedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly invokingActor: ActionParam.PrimitiveType<'string'>;

    readonly isBlocking?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invoke the regulatory tracker core governor check against a submission, recording the result for the calling actor's own governor to consume.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: invokeGovernorCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<invokeGovernorCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invoke the regulatory tracker core governor check against a submission, recording the result for the calling actor's own governor to consume.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkResult
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [diagnosticMessage]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} invokedAt
 * @param {ActionParam.PrimitiveType<"string">} invokingActor
 * @param {ActionParam.PrimitiveType<"boolean">} [isBlocking]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface invokeGovernorCheck extends ActionDefinition<invokeGovernorCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'invokeGovernorCheck';
    description: "Invoke the regulatory tracker core governor check against a submission, recording the result for the calling actor's own governor to consume.";
    displayName: 'Invoke Governor Check';
    modifiedEntities: {
      GovernorCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: invokeGovernorCheck.ParamsDefinition;
    rid: 'ri.action.invoke-governor-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'invoke-governor-check';

    signatures: invokeGovernorCheck.Signatures;
  };
  apiName: 'invokeGovernorCheck';
  type: 'action';
  unsanitizedApiName: 'invoke-governor-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const invokeGovernorCheck: invokeGovernorCheck = {
  apiName: 'invokeGovernorCheck',
  type: 'action',
  unsanitizedApiName: 'invoke-governor-check',
  osdkMetadata: $osdkMetadata,
};
