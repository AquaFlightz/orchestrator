# OData V4 Contract Handoff State

> **Pruning & Reset Rule (GH-600 Domain 3)**: Clear task-specific delta notes after each feature branch merges, keeping only the canonical baseline schema below.

## Canonical Baseline (`ZAPI_BACKEND_O4`)
- **Service Definition**: `ZAPI_BACKEND_O4` (`zbackend/src/zapi_backend_o4.srvd.srvdsrv`)
- **Service URI**: `/sap/opu/odata4/sap/zapi_backend_o4/srvd_a2x/sap/zapi_backend_o4/0001/`
- **Exposed Entity**: `ZC_TBL_SUPPL_TEXT` (Projection on `ZR_TBL_SUPPL_TEXT` / `ZTBL_SUPPL_TEXT`)
  - **Keys**: `SupplID` (`CHAR(10)`), `LanguageCode` (`LANG(1)`)
  - **Fields**: `Description` (`CHAR(365)`)
  - **Behavior Capabilities**: `create`, `update`, `delete` (`strict ( 2 );`)

## Active Feature Delta
- *None (baseline synchronized).*
