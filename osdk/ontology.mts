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
  description: "Common governed interface for cloud-itonami/app-itonami-shidemori under ADR-2608130100 and ADR-0093.",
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

export const objCemeteryLandAttestation = defineObject({
  apiName: "CemeteryLandAttestation",
  displayName: "Cemetery Land Attestation",
  pluralDisplayName: "Cemetery Land Attestations",
  description: "Waqf-equivalent cemetery land record attesting to the dedication, boundaries, and perpetual maintenance covenant of a burial ground under the shidemori substrate.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    parcelDesignation: str(),
    dedicationDate: ts(),
    totalPlots: int(),
    occupiedPlots: int(),
    maintenanceCovenantActive: bool(),
    issuingAuthority: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemorialNftAttestation = defineObject({
  apiName: "MemorialNftAttestation",
  displayName: "Memorial NFT Attestation",
  pluralDisplayName: "Memorial NFT Attestations",
  description: "On-chain memorial NFT record minted through the musubi.funeral_ceremony tight pair, linking a deceased individual to a permanent digital memorial.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    mintPairId: str(),
    deceasedNameRomaji: str(),
    mintTimestamp: ts(),
    memorialTokenUri: str(),
    crossDoctrinalEndorsed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExternalMortuaryEngagement = defineObject({
  apiName: "ExternalMortuaryEngagement",
  displayName: "External Mortuary Engagement",
  pluralDisplayName: "External Mortuary Engagements",
  description: "Contractual engagement record for mortuary services provided by external parties under the toritate cemetery maintenance and Public Fund framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engagementReference: str(),
    serviceScope: str(),
    fundAllocationAmount: dbl(),
    engagementStart: ts(),
    engagementEnd: ts(),
    publicFundDisbursementApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChinkonRemembranceAttestation = defineObject({
  apiName: "ChinkonRemembranceAttestation",
  displayName: "Chinkon Remembrance Attestation",
  pluralDisplayName: "Chinkon Remembrance Attestations",
  description: "Record of a chinkon (鎮魂) remembrance ceremony attestation, documenting the spiritual transition rite and its associated memorial activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ceremonyDate: ts(),
    officiatingActor: str(),
    participantCount: int(),
    griefSupportLinked: bool(),
    remembranceTextSummary: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenShidemoriReview = defineObject({
  apiName: "SilenShidemoriReview",
  displayName: "Silent Shidemori Review",
  pluralDisplayName: "Silent Shidemori Reviews",
  description: "Cross-doctrinal review record for memorial publications and grief literature, ensuring alignment across traditions before kataribe publication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewSubject: str(),
    reviewStatus: str(),
    reviewerActor: str(),
    reviewTimestamp: ts(),
    doctrinalTraditionsCovered: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuccessionHandoffRecord = defineObject({
  apiName: "SuccessionHandoffRecord",
  displayName: "Succession Handoff Record",
  pluralDisplayName: "Succession Handoff Records",
  description: "Record of a chigiri.inheritanceChain succession handoff, documenting the transfer of cemetery rights, memorial stewardship, or plot ownership between parties.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handoffSequence: int(),
    transferType: str(),
    handoffTimestamp: ts(),
    chainComplete: bool(),
    inheritanceChainId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCemeteryContainsMemorial = defineLink({
  apiName: "cemeteryContainsMemorial",
  one: {
    object: objCemeteryLandAttestation,
    metadata: {
      apiName: "memorialRecords",
      displayName: "memorialRecords",
      pluralDisplayName: "memorialRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemorialNftAttestation,
    metadata: {
      apiName: "cemeteryTract",
      displayName: "cemeteryTract",
      pluralDisplayName: "cemeteryTract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemorialRequiresMortuaryEngagement = defineLink({
  apiName: "memorialRequiresMortuaryEngagement",
  one: {
    object: objMemorialNftAttestation,
    metadata: {
      apiName: "engagements",
      displayName: "engagements",
      pluralDisplayName: "engagements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExternalMortuaryEngagement,
    metadata: {
      apiName: "memorialRecord",
      displayName: "memorialRecord",
      pluralDisplayName: "memorialRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCeremonyProducesMemorial = defineLink({
  apiName: "ceremonyProducesMemorial",
  one: {
    object: objChinkonRemembranceAttestation,
    metadata: {
      apiName: "memorials",
      displayName: "memorials",
      pluralDisplayName: "memorials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemorialNftAttestation,
    metadata: {
      apiName: "ceremonyRecord",
      displayName: "ceremonyRecord",
      pluralDisplayName: "ceremonyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewCoversPublication = defineLink({
  apiName: "reviewCoversPublication",
  one: {
    object: objSilenShidemoriReview,
    metadata: {
      apiName: "reviewedCeremonies",
      displayName: "reviewedCeremonies",
      pluralDisplayName: "reviewedCeremonies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChinkonRemembranceAttestation,
    metadata: {
      apiName: "reviewRecord",
      displayName: "reviewRecord",
      pluralDisplayName: "reviewRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHandoffTransfersCemeteryRights = defineLink({
  apiName: "handoffTransfersCemeteryRights",
  one: {
    object: objSuccessionHandoffRecord,
    metadata: {
      apiName: "landRecords",
      displayName: "landRecords",
      pluralDisplayName: "landRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCemeteryLandAttestation,
    metadata: {
      apiName: "handoffRecord",
      displayName: "handoffRecord",
      pluralDisplayName: "handoffRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAttestCemeteryLand = defineCreateObjectAction({
  objectType: objCemeteryLandAttestation,
  apiName: "attest-cemetery-land",
  displayName: "Attest Cemetery Land",
  description: "Create or update a cemetery land attestation record, verifying parcel boundaries and activating the perpetual maintenance covenant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    parcelDesignation: reqStr(),
    dedicationDate: reqTs(),
    totalPlots: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMintMemorialNft = defineCreateObjectAction({
  objectType: objMemorialNftAttestation,
  apiName: "mint-memorial-nft",
  displayName: "Mint Memorial NFT",
  description: "Initiate the musubi.funeral_ceremony tight mint pair to create a memorial NFT attestation for a deceased individual.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    mintPairId: reqStr(),
    deceasedNameRomaji: reqStr(),
    mintTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveMortuaryEngagement = defineCreateObjectAction({
  objectType: objExternalMortuaryEngagement,
  apiName: "approve-mortuary-engagement",
  displayName: "Approve Mortuary Engagement",
  description: "Approve a Public Fund disbursement for an external mortuary engagement under the toritate framework.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    engagementReference: reqStr(),
    serviceScope: reqStr(),
    fundAllocationAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordChinkonCeremony = defineCreateObjectAction({
  objectType: objChinkonRemembranceAttestation,
  apiName: "record-chinkon-ceremony",
  displayName: "Record Chinkon Ceremony",
  description: "Log a chinkon remembrance ceremony with participant details and optionally activate kokoro.grief_support continuity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ceremonyDate: reqTs(),
    officiatingActor: reqStr(),
    participantCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateShidemoriReview = defineCreateObjectAction({
  objectType: objSilenShidemoriReview,
  apiName: "initiate-shidemori-review",
  displayName: "Initiate Shidemori Review",
  description: "Open a cross-doctrinal review for a memorial publication or grief literature before kataribe publication.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewSubject: reqStr(),
    reviewStatus: reqStr(),
    reviewerActor: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteSuccessionHandoff = defineCreateObjectAction({
  objectType: objSuccessionHandoffRecord,
  apiName: "execute-succession-handoff",
  displayName: "Execute Succession Handoff",
  description: "Record a chigiri.inheritanceChain succession handoff transferring cemetery rights or memorial stewardship.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handoffSequence: reqInt(),
    transferType: reqStr(),
    handoffTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
