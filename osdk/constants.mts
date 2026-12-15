export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-regulatory-tracker" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-regulato-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.regulatorysubmissiontracker" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiRegulatoryTrac" as const;
export const ONTOLOGY_DISPLAY_NAME = "Regulatory Submission Tracker" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking regulatory/certification submissions through a closed stage chain from draft to final disposition, enforcing human-evidence gates on consequential transitions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/regulatory-submission-tracker-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatorySubmission": "entityId",
  "StageTransition": "entityId",
  "FilingEvidence": "entityId",
  "RegulatoryTrack": "entityId",
  "AccountFreezeChain": "entityId",
  "GovernorCheck": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "advance-submission-stage": {
    "objectType": "RegulatorySubmission",
    "primaryKey": "entityId"
  },
  "record-filing-evidence": {
    "objectType": "FilingEvidence",
    "primaryKey": "entityId"
  },
  "initiate-account-freeze": {
    "objectType": "AccountFreezeChain",
    "primaryKey": "entityId"
  },
  "invoke-governor-check": {
    "objectType": "GovernorCheck",
    "primaryKey": "entityId"
  },
  "withdraw-submission": {
    "objectType": "RegulatorySubmission",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
