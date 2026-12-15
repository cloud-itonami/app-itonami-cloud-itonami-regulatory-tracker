import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceSubmissionStage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentStage: {
      displayName: 'CurrentStage';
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
    isConsequential: {
      displayName: 'IsConsequential';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    regulatoryBody: {
      displayName: 'RegulatoryBody';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionTitle: {
      displayName: 'SubmissionTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submissionType: {
      displayName: 'SubmissionType';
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
   * Advance a regulatory submission to the next stage in the pipeline, enforcing the ordered-stage chain and requiring evidence for consequential transitions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentStage: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConsequential?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly regulatoryBody: ActionParam.PrimitiveType<'string'>;

    readonly submissionTitle: ActionParam.PrimitiveType<'string'>;

    readonly submissionType?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advance a regulatory submission to the next stage in the pipeline, enforcing the ordered-stage chain and requiring evidence for consequential transitions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceSubmissionStage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceSubmissionStage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advance a regulatory submission to the next stage in the pipeline, enforcing the ordered-stage chain and requiring evidence for consequential transitions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentStage
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConsequential]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"string">} regulatoryBody
 * @param {ActionParam.PrimitiveType<"string">} submissionTitle
 * @param {ActionParam.PrimitiveType<"string">} [submissionType]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceSubmissionStage extends ActionDefinition<advanceSubmissionStage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceSubmissionStage';
    description: 'Advance a regulatory submission to the next stage in the pipeline, enforcing the ordered-stage chain and requiring evidence for consequential transitions.';
    displayName: 'Advance Submission Stage';
    modifiedEntities: {
      RegulatorySubmission: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceSubmissionStage.ParamsDefinition;
    rid: 'ri.action.advance-submission-stage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-submission-stage';

    signatures: advanceSubmissionStage.Signatures;
  };
  apiName: 'advanceSubmissionStage';
  type: 'action';
  unsanitizedApiName: 'advance-submission-stage';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceSubmissionStage: advanceSubmissionStage = {
  apiName: 'advanceSubmissionStage',
  type: 'action',
  unsanitizedApiName: 'advance-submission-stage',
  osdkMetadata: $osdkMetadata,
};
