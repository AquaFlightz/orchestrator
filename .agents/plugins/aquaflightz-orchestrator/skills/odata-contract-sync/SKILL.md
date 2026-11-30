---
name: odata-contract-sync
description: >-
  Verifies OData V4 contract parity between zbackend (SRVD, ZC_* CDS, BDEF) and
  frontend (metadata.xml, manifest.json) to prevent context drift. Use before
  and after cross-repo changes.
---

# OData V4 Contract Synchronization

## Steps

1. Run the deterministic contract parity check from `AquaFlightz`:
   ```powershell
   node orchestrator/.agents/plugins/aquaflightz-orchestrator/skills/odata-contract-sync/scripts/check-contract-parity.mjs
   ```
2. Review any reported mismatches in:
   - Service Definition (`zapi_backend_o4.srvd.srvdsrv`) exposed entities vs `frontend/webapp/localService/mainService/metadata.xml` `<EntitySet>`
   - Projection CDS (`zc_tbl_suppl_text.ddls.asddls`) keys/fields vs `metadata.xml` `<EntityType>` `<Key>` and `<Property>` elements
   - `frontend/webapp/manifest.json` `mainService` URI vs `zapi_backend_o4`
3. Update `orchestrator/.agents/state/odata-contract-handoff.md` whenever the contract changes.
