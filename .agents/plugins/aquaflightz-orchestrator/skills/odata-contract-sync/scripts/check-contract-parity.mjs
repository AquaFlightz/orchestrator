import fs from "node:fs";
import path from "node:path";

const workspaceRoot = path.resolve(import.meta.dirname, "../../../../../../..");
const zbackendSrc = path.join(workspaceRoot, "zbackend", "src");
const frontendRoot = path.join(workspaceRoot, "frontend");
const metadataPath = path.join(frontendRoot, "webapp", "localService", "mainService", "metadata.xml");
const manifestPath = path.join(frontendRoot, "webapp", "manifest.json");

const errors = [];
const summary = {
  exposedEntities: [],
  cdsEntitiesChecked: [],
  manifestServiceUri: null,
};

if (!fs.existsSync(zbackendSrc)) {
  errors.push(`Missing zbackend src directory at ${zbackendSrc}`);
}
if (!fs.existsSync(metadataPath)) {
  errors.push(`Missing frontend metadata.xml at ${metadataPath}`);
}
if (!fs.existsSync(manifestPath)) {
  errors.push(`Missing frontend manifest.json at ${manifestPath}`);
}

if (errors.length === 0) {
  const srvdPath = path.join(zbackendSrc, "zapi_backend_o4.srvd.srvdsrv");
  const srvdText = fs.readFileSync(srvdPath, "utf8");
  const metadataText = fs.readFileSync(metadataPath, "utf8");
  const manifestJson = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

  summary.manifestServiceUri = manifestJson?.["sap.app"]?.dataSources?.mainService?.uri ?? null;
  if (!summary.manifestServiceUri || !summary.manifestServiceUri.includes("zapi_backend_o4")) {
    errors.push(`manifest.json mainService URI does not reference zapi_backend_o4: ${summary.manifestServiceUri}`);
  }

  const exposeMatches = [...srvdText.matchAll(/expose\s+([A-Za-z0-9_]+)(?:\s+as\s+([A-Za-z0-9_]+))?\s*;/gi)];
  for (const m of exposeMatches) {
    const entityName = m[1];
    const alias = m[2] || entityName;
    summary.exposedEntities.push({ entityName, alias });

    const entitySetRegex = new RegExp(`<EntitySet\\s+[^>]*Name="${alias}"`, "i");
    if (!entitySetRegex.test(metadataText)) {
      errors.push(`EntitySet "${alias}" exposed in zapi_backend_o4.srvd.srvdsrv is missing from frontend metadata.xml`);
    }

    const cdsFile = path.join(zbackendSrc, `${entityName.toLowerCase()}.ddls.asddls`);
    if (!fs.existsSync(cdsFile)) {
      errors.push(`CDS file missing for exposed entity: ${cdsFile}`);
      continue;
    }

    const cdsText = fs.readFileSync(cdsFile, "utf8");
    const bodyMatch = cdsText.match(/(?:as\s+projection\s+on|as\s+select\s+from)[\s\S]*?\{([\s\S]*?)\}/i);
    if (bodyMatch) {
      const lines = bodyMatch[1]
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l && !l.startsWith("//") && !l.startsWith("_"));

      const cdsKeys = [];
      const cdsFields = [];
      for (const line of lines) {
        const clean = line.replace(/,$/, "").trim();
        const keyMatch = clean.match(/^key\s+([A-Za-z0-9_]+)$/i);
        if (keyMatch) {
          cdsKeys.push(keyMatch[1]);
          cdsFields.push(keyMatch[1]);
        } else if (/^[A-Za-z0-9_]+$/.test(clean)) {
          cdsFields.push(clean);
        }
      }

      const entityTypeMatch = metadataText.match(
        new RegExp(`<EntityType\\s+Name="${entityName}Type"[^>]*>([\\s\\S]*?)<\\/EntityType>`, "i")
      );
      if (!entityTypeMatch) {
        errors.push(`EntityType "${entityName}Type" missing from frontend metadata.xml`);
      } else {
        const entityXml = entityTypeMatch[1];
        for (const field of cdsFields) {
          if (!new RegExp(`<Property\\s+[^>]*Name="${field}"`, "i").test(entityXml)) {
            errors.push(`CDS field "${field}" on ${entityName} is missing from metadata.xml EntityType ${entityName}Type`);
          }
        }
        for (const keyField of cdsKeys) {
          if (!new RegExp(`<PropertyRef\\s+[^>]*Name="${keyField}"`, "i").test(entityXml)) {
            errors.push(`CDS key "${keyField}" on ${entityName} is missing from metadata.xml <Key>`);
          }
        }
        summary.cdsEntitiesChecked.push({ entityName, cdsKeys, cdsFields });
      }
    }
  }
}

const result = {
  passed: errors.length === 0,
  timestamp: new Date().toISOString(),
  summary,
  errors,
};

console.log(JSON.stringify(result, null, 2));
process.exit(result.passed ? 0 : 1);
