export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3321" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-332-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.insurancebrokeragepractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3321" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Insurance Brokerage Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent insurance brokerage practice managing policy documents, claims, and actor-governed workflows under ISCO-08 3321." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/insurance-brokerage-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PolicyDocument": "entityId",
  "ClaimRecord": "entityId",
  "BrokerageActor": "entityId",
  "GovernanceRule": "entityId",
  "AdvisorSession": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-new-claim": {
    "objectType": "ClaimRecord",
    "primaryKey": "entityId"
  },
  "escalate-claim-for-approval": {
    "objectType": "ClaimRecord",
    "primaryKey": "entityId"
  },
  "activate-governance-rule": {
    "objectType": "GovernanceRule",
    "primaryKey": "entityId"
  },
  "commit-claim-decision": {
    "objectType": "ClaimRecord",
    "primaryKey": "entityId"
  },
  "place-hard-hold": {
    "objectType": "BrokerageActor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
