export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8219" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-821-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communityofficesupportservices" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8219" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Office Support Services Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8219 — retail photocopying, document preparation, and specialized office support activities — covering job lifecycle, robotics-assisted staging, supply management, and append-o" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-office-support-services-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceJob": "jobId",
  "DocumentPreparationScope": "scopeId",
  "RoboticsStagingRecord": "stagingId",
  "SupplyOrder": "orderId",
  "AuditLedgerEntry": "entryId",
  "ServiceSchedule": "scheduleId"
} as const;
export const ACTION_BINDINGS = {
  "submit-service-job": {
    "objectType": "ServiceJob",
    "primaryKey": "jobId"
  },
  "stage-robotics-operation": {
    "objectType": "RoboticsStagingRecord",
    "primaryKey": "stagingId"
  },
  "flag-confidentiality-concern": {
    "objectType": "ServiceJob",
    "primaryKey": "jobId"
  },
  "coordinate-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "orderId"
  },
  "complete-service-job": {
    "objectType": "ServiceJob",
    "primaryKey": "jobId"
  },
  "assign-schedule-slot": {
    "objectType": "ServiceSchedule",
    "primaryKey": "scheduleId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
