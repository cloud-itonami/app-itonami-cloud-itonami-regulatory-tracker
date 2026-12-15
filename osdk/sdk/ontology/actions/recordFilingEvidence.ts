import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordFilingEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agencyReference: {
      displayName: 'AgencyReference';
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
    evidenceType: {
      displayName: 'EvidenceType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filedBy: {
      displayName: 'FiledBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filingDate: {
      displayName: 'FilingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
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
   * Attach human-evidence (filed-by, filing-date, agency-reference) to a consequential stage transition. Evidence fields are never defaulted or auto-generated.
   */
  export interface Params {
    readonly agencyReference: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceType?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filedBy: ActionParam.PrimitiveType<'string'>;

    readonly filingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Attach human-evidence (filed-by, filing-date, agency-reference) to a consequential stage transition. Evidence fields are never defaulted or auto-generated.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordFilingEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordFilingEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Attach human-evidence (filed-by, filing-date, agency-reference) to a consequential stage transition. Evidence fields are never defaulted or auto-generated.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agencyReference
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [evidenceType]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} filingDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordFilingEvidence extends ActionDefinition<recordFilingEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordFilingEvidence';
    description: 'Attach human-evidence (filed-by, filing-date, agency-reference) to a consequential stage transition. Evidence fields are never defaulted or auto-generated.';
    displayName: 'Record Filing Evidence';
    modifiedEntities: {
      FilingEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: recordFilingEvidence.ParamsDefinition;
    rid: 'ri.action.record-filing-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-filing-evidence';

    signatures: recordFilingEvidence.Signatures;
  };
  apiName: 'recordFilingEvidence';
  type: 'action';
  unsanitizedApiName: 'record-filing-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordFilingEvidence: recordFilingEvidence = {
  apiName: 'recordFilingEvidence',
  type: 'action',
  unsanitizedApiName: 'record-filing-evidence',
  osdkMetadata: $osdkMetadata,
};
