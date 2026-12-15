export const REPO_FULL_NAME = "cloud-itonami/app-itonami-shidemori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-shidemori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.shidemorimemorialcemetery" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiShidemori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Shidemori Memorial & Cemetery Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the shidemori (死出守) religious-corp memorial and cemetery substrate, covering cemetery land attestations, memorial NFT minting, mortuary engagements, grief continuity, and cross-doctrinal" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/shidemori-memorial-cemetery-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CemeteryLandAttestation": "entityId",
  "MemorialNftAttestation": "entityId",
  "ExternalMortuaryEngagement": "entityId",
  "ChinkonRemembranceAttestation": "entityId",
  "SilenShidemoriReview": "entityId",
  "SuccessionHandoffRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "attest-cemetery-land": {
    "objectType": "CemeteryLandAttestation",
    "primaryKey": "entityId"
  },
  "mint-memorial-nft": {
    "objectType": "MemorialNftAttestation",
    "primaryKey": "entityId"
  },
  "approve-mortuary-engagement": {
    "objectType": "ExternalMortuaryEngagement",
    "primaryKey": "entityId"
  },
  "record-chinkon-ceremony": {
    "objectType": "ChinkonRemembranceAttestation",
    "primaryKey": "entityId"
  },
  "initiate-shidemori-review": {
    "objectType": "SilenShidemoriReview",
    "primaryKey": "entityId"
  },
  "execute-succession-handoff": {
    "objectType": "SuccessionHandoffRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
