import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-regulatory-tracker under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRegulatorySubmission = defineObject({
  apiName: "RegulatorySubmission",
  displayName: "Regulatory Submission",
  pluralDisplayName: "Regulatory Submissions",
  description: "A single regulatory or certification submission tracked through the full lifecycle stage chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    submissionTitle: str(),
    currentStage: str(),
    regulatoryBody: str(),
    submissionType: str(),
    isConsequential: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStageTransition = defineObject({
  apiName: "StageTransition",
  displayName: "Stage Transition",
  pluralDisplayName: "Stage Transitions",
  description: "A record of a single transition between pipeline stages, enforcing the ordered-stage engine constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fromStage: str(),
    toStage: str(),
    transitionTimestamp: ts(),
    requiresEvidence: bool(),
    transitionedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingEvidence = defineObject({
  apiName: "FilingEvidence",
  displayName: "Filing Evidence",
  pluralDisplayName: "Filing Evidences",
  description: "Ground-truth human-evidence record required for consequential transitions such as submission, approval, or rejection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filedBy: str(),
    filingDate: ts(),
    agencyReference: str(),
    evidenceType: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryTrack = defineObject({
  apiName: "RegulatoryTrack",
  displayName: "Regulatory Track",
  pluralDisplayName: "Regulatory Tracks",
  description: "A named track grouping related submissions under a common regulatory theme or program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackName: str(),
    trackDescription: str(),
    isActive: bool(),
    createdDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAccountFreezeChain = defineObject({
  apiName: "AccountFreezeChain",
  displayName: "Account Freeze Chain",
  pluralDisplayName: "Account Freeze Chains",
  description: "A chain of account freeze events linked to regulatory decisions, as described in ADR-0002.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    freezeTrigger: str(),
    freezeStatus: str(),
    initiatedAt: ts(),
    expiresAt: ts(),
    isLifted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheck = defineObject({
  apiName: "GovernorCheck",
  displayName: "Governor Check",
  pluralDisplayName: "Governor Checks",
  description: "A record of a governor invocation against the regulatory tracker core, capturing the check result and context.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkResult: str(),
    invokedAt: ts(),
    invokingActor: str(),
    isBlocking: bool(),
    diagnosticMessage: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSubmissionHasStageTransitions = defineLink({
  apiName: "submissionHasStageTransitions",
  one: {
    object: objRegulatorySubmission,
    metadata: {
      apiName: "stageTransitions",
      displayName: "stageTransitions",
      pluralDisplayName: "stageTransitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStageTransition,
    metadata: {
      apiName: "parentSubmission",
      displayName: "parentSubmission",
      pluralDisplayName: "parentSubmission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStageTransitionRequiresEvidence = defineLink({
  apiName: "stageTransitionRequiresEvidence",
  one: {
    object: objStageTransition,
    metadata: {
      apiName: "requiredEvidence",
      displayName: "requiredEvidence",
      pluralDisplayName: "requiredEvidence",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingEvidence,
    metadata: {
      apiName: "supportingTransition",
      displayName: "supportingTransition",
      pluralDisplayName: "supportingTransition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatoryTrackContainsSubmissions = defineLink({
  apiName: "regulatoryTrackContainsSubmissions",
  one: {
    object: objRegulatoryTrack,
    metadata: {
      apiName: "trackSubmissions",
      displayName: "trackSubmissions",
      pluralDisplayName: "trackSubmissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatorySubmission,
    metadata: {
      apiName: "parentTrack",
      displayName: "parentTrack",
      pluralDisplayName: "parentTrack",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegulatorySubmissionTriggersFreezeChain = defineLink({
  apiName: "regulatorySubmissionTriggersFreezeChain",
  one: {
    object: objRegulatorySubmission,
    metadata: {
      apiName: "freezeChains",
      displayName: "freezeChains",
      pluralDisplayName: "freezeChains",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAccountFreezeChain,
    metadata: {
      apiName: "triggeringSubmission",
      displayName: "triggeringSubmission",
      pluralDisplayName: "triggeringSubmission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorCheckValidatesSubmission = defineLink({
  apiName: "governorCheckValidatesSubmission",
  one: {
    object: objGovernorCheck,
    metadata: {
      apiName: "validatedSubmissions",
      displayName: "validatedSubmissions",
      pluralDisplayName: "validatedSubmissions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatorySubmission,
    metadata: {
      apiName: "checkedSubmission",
      displayName: "checkedSubmission",
      pluralDisplayName: "checkedSubmission",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAdvanceSubmissionStage = defineCreateObjectAction({
  objectType: objRegulatorySubmission,
  apiName: "advance-submission-stage",
  displayName: "Advance Submission Stage",
  description: "Advance a regulatory submission to the next stage in the pipeline, enforcing the ordered-stage chain and requiring evidence for consequential transitions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    submissionTitle: reqStr(),
    currentStage: reqStr(),
    regulatoryBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordFilingEvidence = defineCreateObjectAction({
  objectType: objFilingEvidence,
  apiName: "record-filing-evidence",
  displayName: "Record Filing Evidence",
  description: "Attach human-evidence (filed-by, filing-date, agency-reference) to a consequential stage transition. Evidence fields are never defaulted or auto-generated.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filedBy: reqStr(),
    filingDate: reqTs(),
    agencyReference: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateAccountFreeze = defineCreateObjectAction({
  objectType: objAccountFreezeChain,
  apiName: "initiate-account-freeze",
  displayName: "Initiate Account Freeze",
  description: "Create an account freeze chain linked to a regulatory decision, following the named-tracks and freeze-chain protocol from ADR-0002.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    freezeTrigger: reqStr(),
    freezeStatus: reqStr(),
    initiatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInvokeGovernorCheck = defineCreateObjectAction({
  objectType: objGovernorCheck,
  apiName: "invoke-governor-check",
  displayName: "Invoke Governor Check",
  description: "Invoke the regulatory tracker core governor check against a submission, recording the result for the calling actor's own governor to consume.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkResult: reqStr(),
    invokedAt: reqTs(),
    invokingActor: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionWithdrawSubmission = defineCreateObjectAction({
  objectType: objRegulatorySubmission,
  apiName: "withdraw-submission",
  displayName: "Withdraw Submission",
  description: "Withdraw a regulatory submission from the pipeline, transitioning it to the withdrawn terminal state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    submissionTitle: reqStr(),
    currentStage: reqStr(),
    regulatoryBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
