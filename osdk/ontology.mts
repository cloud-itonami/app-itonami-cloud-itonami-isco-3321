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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3321 under ADR-2608130100 and ADR-0093.",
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

export const objPolicyDocument = defineObject({
  apiName: "PolicyDocument",
  displayName: "Policy Document",
  pluralDisplayName: "Policy Documents",
  description: "An insurance policy document managed by the brokerage practice, including binder records and coverage terms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyNumber: str(),
    coverageType: str(),
    premiumAmount: dbl(),
    effectiveDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClaimRecord = defineObject({
  apiName: "ClaimRecord",
  displayName: "Claim Record",
  pluralDisplayName: "Claim Records",
  description: "An insurance claim filed against a policy, tracked through the governor-gated actor pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimNumber: str(),
    claimAmount: dbl(),
    incidentDate: ts(),
    status: str(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrokerageActor = defineObject({
  apiName: "BrokerageActor",
  displayName: "Brokerage Actor",
  pluralDisplayName: "Brokerage Actors",
  description: "The langgraph state-graph actor that orchestrates the insurance brokerage workflow from intake through commit or hold.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currentState: str(),
    lastTransition: ts(),
    transitionCount: int(),
    isHardHold: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceRule = defineObject({
  apiName: "GovernanceRule",
  displayName: "Governance Rule",
  pluralDisplayName: "Governance Rules",
  description: "A rule enforced by the InsuranceBrokerageGovernor to gate actor decisions and ensure policy compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleType: str(),
    thresholdValue: dbl(),
    isActive: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorSession = defineObject({
  apiName: "AdvisorSession",
  displayName: "Advisor Session",
  pluralDisplayName: "Advisor Sessions",
  description: "A session of the Insurance Advisor providing coverage recommendations and risk assessments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionTopic: str(),
    riskScore: dbl(),
    recommendation: str(),
    startedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit record capturing state transitions, decisions, and governance events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    actorId: str(),
    eventTimestamp: ts(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPolicyDocumentHasClaim = defineLink({
  apiName: "policyDocumentHasClaim",
  one: {
    object: objPolicyDocument,
    metadata: {
      apiName: "claims",
      displayName: "claims",
      pluralDisplayName: "claims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClaimRecord,
    metadata: {
      apiName: "policyDocument",
      displayName: "policyDocument",
      pluralDisplayName: "policyDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkClaimRecordProcessedByActor = defineLink({
  apiName: "claimRecordProcessedByActor",
  one: {
    object: objClaimRecord,
    metadata: {
      apiName: "processedClaims",
      displayName: "processedClaims",
      pluralDisplayName: "processedClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrokerageActor,
    metadata: {
      apiName: "actor",
      displayName: "actor",
      pluralDisplayName: "actor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBrokerageActorGovernedByRule = defineLink({
  apiName: "brokerageActorGovernedByRule",
  one: {
    object: objBrokerageActor,
    metadata: {
      apiName: "governingRules",
      displayName: "governingRules",
      pluralDisplayName: "governingRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceRule,
    metadata: {
      apiName: "actor",
      displayName: "actor",
      pluralDisplayName: "actor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAdvisorSessionInformedByClaim = defineLink({
  apiName: "advisorSessionInformedByClaim",
  one: {
    object: objAdvisorSession,
    metadata: {
      apiName: "informedClaims",
      displayName: "informedClaims",
      pluralDisplayName: "informedClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClaimRecord,
    metadata: {
      apiName: "advisorSession",
      displayName: "advisorSession",
      pluralDisplayName: "advisorSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerEntryRecordsActor = defineLink({
  apiName: "auditLedgerEntryRecordsActor",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedEvents",
      displayName: "recordedEvents",
      pluralDisplayName: "recordedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrokerageActor,
    metadata: {
      apiName: "actorRef5",
      displayName: "actorRef5",
      pluralDisplayName: "actorRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionFileNewClaim = defineCreateObjectAction({
  objectType: objClaimRecord,
  apiName: "file-new-claim",
  displayName: "File New Claim",
  description: "Creates a new claim record and initiates the intake state transition in the brokerage actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimNumber: reqStr(),
    claimAmount: reqDbl(),
    incidentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateClaimForApproval = defineCreateObjectAction({
  objectType: objClaimRecord,
  apiName: "escalate-claim-for-approval",
  displayName: "Escalate Claim for Approval",
  description: "Moves a claim into the request-approval state, triggering a human-in-the-loop interrupt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimNumber: reqStr(),
    claimAmount: reqDbl(),
    incidentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateGovernanceRule = defineCreateObjectAction({
  objectType: objGovernanceRule,
  apiName: "activate-governance-rule",
  displayName: "Activate Governance Rule",
  description: "Enables a governance rule so it is enforced during actor state transitions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleType: reqStr(),
    thresholdValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitClaimDecision = defineCreateObjectAction({
  objectType: objClaimRecord,
  apiName: "commit-claim-decision",
  displayName: "Commit Claim Decision",
  description: "Finalizes a claim decision when the governor approves and the :ok? predicate is satisfied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimNumber: reqStr(),
    claimAmount: reqDbl(),
    incidentDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceHardHold = defineCreateObjectAction({
  objectType: objBrokerageActor,
  apiName: "place-hard-hold",
  displayName: "Place Hard Hold",
  description: "Forces the actor into a hard hold state that blocks all further transitions until manually released.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentState: reqStr(),
    lastTransition: reqTs(),
    transitionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
