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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8219 under ADR-2608130100 and ADR-0093.",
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

export const objServiceJob = defineObject({
  apiName: "ServiceJob",
  displayName: "Service Job",
  pluralDisplayName: "Service Jobs",
  description: "A single office-support job (photocopying, document preparation, mailing, or business-support task) submitted by a patron and tracked through its lifecycle.",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jobId: str(),
    patronName: str(),
    jobType: str(),
    pageCount: int(),
    urgencyLevel: str(),
    submittedAt: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentPreparationScope = defineObject({
  apiName: "DocumentPreparationScope",
  displayName: "Document Preparation Scope",
  pluralDisplayName: "Document Preparation Scopes",
  description: "A defined scope of document-handling work including formatting, typing, collation, and finishing requirements for a batch of documents.",
  primaryKeyPropertyApiName: "scopeId",
  titlePropertyApiName: "scopeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scopeId: str(),
    scopeName: str(),
    documentFormat: str(),
    bindingRequirement: str(),
    qualityTier: str(),
    estimatedHours: dbl(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoboticsStagingRecord = defineObject({
  apiName: "RoboticsStagingRecord",
  displayName: "Robotics Staging Record",
  pluralDisplayName: "Robotics Staging Records",
  description: "A record of robotic-assisted photocopying, printing, or finishing operations staged for a service job, including equipment state and throughput metrics.",
  primaryKeyPropertyApiName: "stagingId",
  titlePropertyApiName: "stagingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stagingId: str(),
    equipmentId: str(),
    throughputRate: dbl(),
    errorCount: int(),
    operatorId: str(),
    stagedAt: ts(),
    completedAt: ts(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "An order for consumable supplies (toner, paper, binding materials, envelopes) required to fulfill service jobs.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    supplierName: str(),
    itemDescription: str(),
    quantity: int(),
    unitCost: dbl(),
    orderedAt: ts(),
    deliveredAt: ts(),
    jobId: str(),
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
  description: "An immutable, append-only entry in the governance audit ledger recording state transitions, operator actions, and compliance events.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    eventType: str(),
    actorId: str(),
    payloadHash: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceSchedule = defineObject({
  apiName: "ServiceSchedule",
  displayName: "Service Schedule",
  pluralDisplayName: "Service Schedules",
  description: "A time-slot allocation for a service job on a specific equipment or operator, coordinating workflow sequencing.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    slotStart: ts(),
    slotEnd: ts(),
    assignedOperatorId: str(),
    assignedEquipmentId: str(),
    isRecurring: bool(),
    jobId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJobHasPreparationScope = defineLink({
  apiName: "jobHasPreparationScope",
  one: {
    object: objServiceJob,
    metadata: {
      apiName: "preparationScopes",
      displayName: "preparationScopes",
      pluralDisplayName: "preparationScopes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentPreparationScope,
    metadata: {
      apiName: "parentJob",
      displayName: "parentJob",
      pluralDisplayName: "parentJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkJobHasStagingRecord = defineLink({
  apiName: "jobHasStagingRecord",
  one: {
    object: objServiceJob,
    metadata: {
      apiName: "stagingRecords",
      displayName: "stagingRecords",
      pluralDisplayName: "stagingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoboticsStagingRecord,
    metadata: {
      apiName: "parentJob",
      displayName: "parentJob",
      pluralDisplayName: "parentJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkJobHasScheduleSlot = defineLink({
  apiName: "jobHasScheduleSlot",
  one: {
    object: objServiceJob,
    metadata: {
      apiName: "scheduleSlots",
      displayName: "scheduleSlots",
      pluralDisplayName: "scheduleSlots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceSchedule,
    metadata: {
      apiName: "parentJob",
      displayName: "parentJob",
      pluralDisplayName: "parentJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkJobRequiresSupplyOrder = defineLink({
  apiName: "jobRequiresSupplyOrder",
  one: {
    object: objServiceJob,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyOrder,
    metadata: {
      apiName: "parentJob",
      displayName: "parentJob",
      pluralDisplayName: "parentJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const linkJobHasAuditEntries = defineLink({
  apiName: "jobHasAuditEntries",
  one: {
    object: objServiceJob,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "parentJob",
      displayName: "parentJob",
      pluralDisplayName: "parentJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jobId",
});

export const actionSubmitServiceJob = defineCreateObjectAction({
  objectType: objServiceJob,
  apiName: "submit-service-job",
  displayName: "Submit Service Job",
  description: "Creates a new service job record with initial status 'queued', validates patron information, and appends a job-created entry to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    patronName: reqStr(),
    jobType: reqStr(),
    pageCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStageRoboticsOperation = defineCreateObjectAction({
  objectType: objRoboticsStagingRecord,
  apiName: "stage-robotics-operation",
  displayName: "Stage Robotics Operation",
  description: "Initiates a robotics-assisted staging record for a service job, assigns equipment and operator, and begins throughput monitoring.",
  status: "active",
  parameterConfiguration: {
    stagingId: reqStr(),
    equipmentId: reqStr(),
    throughputRate: reqDbl(),
    errorCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagConfidentialityConcern = defineCreateObjectAction({
  objectType: objServiceJob,
  apiName: "flag-confidentiality-concern",
  displayName: "Flag Confidentiality Concern",
  description: "Sets the confidentiality flag on a service job, triggering special handling protocols and recording the action in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    patronName: reqStr(),
    jobType: reqStr(),
    pageCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "coordinate-supply-order",
  displayName: "Coordinate Supply Order",
  description: "Creates or updates a supply order linked to a service job, tracking vendor, quantity, and delivery status.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    supplierName: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteServiceJob = defineCreateObjectAction({
  objectType: objServiceJob,
  apiName: "complete-service-job",
  displayName: "Complete Service Job",
  description: "Transitions a service job to 'completed' status, finalizes cost calculation, and appends a job-completed entry to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    patronName: reqStr(),
    jobType: reqStr(),
    pageCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignScheduleSlot = defineCreateObjectAction({
  objectType: objServiceSchedule,
  apiName: "assign-schedule-slot",
  displayName: "Assign Schedule Slot",
  description: "Creates a time-slot allocation for a service job, assigning an operator and equipment to a specific time window.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    slotStart: reqTs(),
    slotEnd: reqTs(),
    assignedOperatorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
