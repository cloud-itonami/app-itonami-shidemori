<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-shidemori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-shidemori-v1`
- **Display Name**: Shidemori Memorial & Cemetery Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `shidemoriMemorialCemeteryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `shidemoriMemorialCemeteryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CemeteryLandAttestation` (PK: `entityId`) — Waqf-equivalent cemetery land attestation record binding a physical plot to the shidemori substrate under ISIC Rev.5 9630 classification.
- `ExternalMortuaryEngagement` (PK: `entityId`) — Public-fund mortuary engagement record linking an external mortuary service provider to a deceased's burial or cremation plan under toritate coordination.
- `ChinkonRemembranceAttestation` (PK: `entityId`) — Record of a chinkon (鎮魂) ceremony attesting to the spiritual transition and remembrance of the deceased, coordinated with musubi.funeral_ceremony.
- `MemorialNftAttestation` (PK: `entityId`) — On-chain memorial NFT mint record paired with musubi.funeral_ceremony under the TIGHT memorial NFT mint pair protocol.
- `SuccessionHandoffRecord` (PK: `entityId`) — Record of inheritance chain succession handoff coordinated with chigiri.inheritanceChain under the TIGHT succession handoff pair protocol.
- `SilenShidemoriReview` (PK: `entityId`) — Governed review record for the shidemori actor within the 10-actor 30min-loop wave, validating charter gates and cross-actor coordination integrity.
