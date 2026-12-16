import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCemeteryLandAttestation = defineObject({
  apiName: "CemeteryLandAttestation",
  displayName: "Cemetery Land Attestation",
  pluralDisplayName: "Cemetery Land Attestations",
  description: "Waqf-equivalent cemetery land attestation record binding a physical plot to the shidemori substrate under ISIC Rev.5 9630 classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    plotIdentifier: str(),
    attestingAuthority: str(),
    landAreaSquareMeters: dbl(),
    waqfDesignation: bool(),
    attestationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExternalMortuaryEngagement = defineObject({
  apiName: "ExternalMortuaryEngagement",
  displayName: "External Mortuary Engagement",
  pluralDisplayName: "External Mortuary Engagements",
  description: "Public-fund mortuary engagement record linking an external mortuary service provider to a deceased's burial or cremation plan under toritate coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engagementReference: str(),
    serviceProviderName: str(),
    ceremonyType: str(),
    estimatedCostYen: dbl(),
    fundAllocationRatio: dbl(),
    engagementStartTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChinkonRemembranceAttestation = defineObject({
  apiName: "ChinkonRemembranceAttestation",
  displayName: "Chinkon Remembrance Attestation",
  pluralDisplayName: "Chinkon Remembrance Attestations",
  description: "Record of a chinkon (鎮魂) ceremony attesting to the spiritual transition and remembrance of the deceased, coordinated with musubi.funeral_ceremony.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deceasedNameRomaji: str(),
    ceremonyDate: ts(),
    officiatingPriestName: str(),
    griefSupportActorRef: str(),
    memorialPublicationFlag: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemorialNftAttestation = defineObject({
  apiName: "MemorialNftAttestation",
  displayName: "Memorial NFT Attestation",
  pluralDisplayName: "Memorial NFT Attestations",
  description: "On-chain memorial NFT mint record paired with musubi.funeral_ceremony under the TIGHT memorial NFT mint pair protocol.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tokenIdentifier: str(),
    mintTimestamp: ts(),
    associatedCeremonyId: str(),
    crossActorPairStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuccessionHandoffRecord = defineObject({
  apiName: "SuccessionHandoffRecord",
  displayName: "Succession Handoff Record",
  pluralDisplayName: "Succession Handoff Records",
  description: "Record of inheritance chain succession handoff coordinated with chigiri.inheritanceChain under the TIGHT succession handoff pair protocol.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handoffReference: str(),
    predecessorNameRomaji: str(),
    successorNameRomaji: str(),
    handoffTimestamp: ts(),
    crossActorPairStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenShidemoriReview = defineObject({
  apiName: "SilenShidemoriReview",
  displayName: "Silen Shidemori Review",
  pluralDisplayName: "Silen Shidemori Reviews",
  description: "Governed review record for the shidemori actor within the 10-actor 30min-loop wave, validating charter gates and cross-actor coordination integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reviewCycleId: str(),
    waveNumber: int(),
    charterGateStatus: str(),
    reviewerActorRef: str(),
    reviewTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCemeteryLandSupportsEngagement = defineLink({
  apiName: "cemeteryLandSupportsEngagement",
  one: {
    object: objCemeteryLandAttestation,
    metadata: {
      apiName: "supportedEngagements",
      displayName: "supportedEngagements",
      pluralDisplayName: "supportedEngagements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExternalMortuaryEngagement,
    metadata: {
      apiName: "supportingLandAttestation",
      displayName: "supportingLandAttestation",
      pluralDisplayName: "supportingLandAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChinkonCeremonyProducesMemorialNft = defineLink({
  apiName: "chinkonCeremonyProducesMemorialNft",
  one: {
    object: objChinkonRemembranceAttestation,
    metadata: {
      apiName: "producedMemorialNfts",
      displayName: "producedMemorialNfts",
      pluralDisplayName: "producedMemorialNfts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemorialNftAttestation,
    metadata: {
      apiName: "originatingCeremony",
      displayName: "originatingCeremony",
      pluralDisplayName: "originatingCeremony",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSuccessionHandoffReferencesCeremony = defineLink({
  apiName: "successionHandoffReferencesCeremony",
  one: {
    object: objSuccessionHandoffRecord,
    metadata: {
      apiName: "referencedCeremonies",
      displayName: "referencedCeremonies",
      pluralDisplayName: "referencedCeremonies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChinkonRemembranceAttestation,
    metadata: {
      apiName: "originatingHandoff",
      displayName: "originatingHandoff",
      pluralDisplayName: "originatingHandoff",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSilenReviewCoversLandAttestation = defineLink({
  apiName: "silenReviewCoversLandAttestation",
  one: {
    object: objSilenShidemoriReview,
    metadata: {
      apiName: "coveredLandAttestations",
      displayName: "coveredLandAttestations",
      pluralDisplayName: "coveredLandAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCemeteryLandAttestation,
    metadata: {
      apiName: "reviewingRecord",
      displayName: "reviewingRecord",
      pluralDisplayName: "reviewingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSilenReviewValidatesEngagement = defineLink({
  apiName: "silenReviewValidatesEngagement",
  one: {
    object: objSilenShidemoriReview,
    metadata: {
      apiName: "validatedEngagements",
      displayName: "validatedEngagements",
      pluralDisplayName: "validatedEngagements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExternalMortuaryEngagement,
    metadata: {
      apiName: "reviewingRecord",
      displayName: "reviewingRecord",
      pluralDisplayName: "reviewingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "shidemoriMemorialCemeteryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "shidemoriMemorialCemeteryGovernedRecords",
      displayName: "shidemoriMemorialCemeteryGovernedRecords",
      pluralDisplayName: "shidemoriMemorialCemeteryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCemeteryLandAttestation,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "shidemoriMemorialCemeteryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "shidemoriMemorialCemeteryDomainItems",
      displayName: "shidemoriMemorialCemeteryDomainItems",
      pluralDisplayName: "shidemoriMemorialCemeteryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCemeteryLandAttestation,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAttestCemeteryLand = defineCreateObjectAction({
  objectType: objCemeteryLandAttestation,
  apiName: "attest-cemetery-land",
  displayName: "Attest Cemetery Land",
  description: "Create or update a cemetery land attestation record, binding a physical plot to the shidemori substrate under waqf-equivalent designation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    plotIdentifier: reqStr(),
    attestingAuthority: reqStr(),
    landAreaSquareMeters: reqDbl(),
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
  description: "Approve an external mortuary engagement under toritate coordination, validating fund allocation ratios and public fund eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    engagementReference: reqStr(),
    serviceProviderName: reqStr(),
    ceremonyType: reqStr(),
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
  description: "Record a chinkon (鎮魂) ceremony attestation, coordinating with musubi.funeral_ceremony and kokoro.grief_support cross-actor references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deceasedNameRomaji: reqStr(),
    ceremonyDate: reqTs(),
    officiatingPriestName: reqStr(),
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
  description: "Mint a memorial NFT paired with musubi.funeral_ceremony under the TIGHT memorial NFT mint pair protocol.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tokenIdentifier: reqStr(),
    mintTimestamp: reqTs(),
    associatedCeremonyId: reqStr(),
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
  description: "Execute an inheritance chain succession handoff coordinated with chigiri.inheritanceChain under the TIGHT succession handoff pair protocol.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handoffReference: reqStr(),
    predecessorNameRomaji: reqStr(),
    successorNameRomaji: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateSilenReview = defineCreateObjectAction({
  objectType: objSilenShidemoriReview,
  apiName: "initiate-silen-review",
  displayName: "Initiate Silen Review",
  description: "Initiate a silen review cycle for the shidemori actor within the 10-actor 30min-loop wave, validating charter gates and cross-actor integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reviewCycleId: reqStr(),
    waveNumber: reqInt(),
    charterGateStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
