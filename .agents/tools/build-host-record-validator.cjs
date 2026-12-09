// Compile the pinned schema into a reader that needs no project dependencies.
const { readFileSync, writeFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { createHash } = require('node:crypto');
const { createRequire } = require('node:module');
const root = resolve(__dirname, '../..');
const dependencies = createRequire(resolve(process.argv[2] ?? `${root}/templates/nextjs-postgres`, 'package.json'));
const Ajv2020 = dependencies('ajv/dist/2020.js');
const standalone = dependencies('ajv/dist/standalone').default;
const { _ } = dependencies('ajv/dist/compile/codegen');
const { _Code } = dependencies('ajv/dist/compile/codegen/code');
const { buildSync } = dependencies('esbuild');
const { timestamp } = require('../skills/merge/scripts/host-record.cjs');
const folder = resolve(root, '.agents/skills/merge');
const schema = JSON.parse(readFileSync(`${folder}/contracts/ai-host-kit/host-record.schema.json`, 'utf8'));
const ajv = new Ajv2020({ strict: false, strictNumbers: true, allErrors: true, code: { source: true, formats: _`{ "date-time": ${new _Code(timestamp.toString())} }` } });
ajv.addFormat('date-time', timestamp);
const checkOnly = process.argv[3] === '--check';
const ajvDir = resolve(dependencies.resolve('ajv/package.json'), '..');
function schemaForHandover() { return JSON.parse(readFileSync(resolve(root, 'hosting/handover.schema.json'), 'utf8')); }
function bundle(compiler, validate, name) {
  let output = buildSync({
    absWorkingDir: ajvDir,
    stdin: { contents: standalone(compiler, name === 'handover' ? { schemaValidate: 'handover', outsideServiceConfig: 'handover#/$defs/outsideServiceConfig' } : validate), resolveDir: ajvDir },
    bundle: true, platform: 'node', format: 'cjs', write: false, legalComments: 'none',
    banner: { js: '/* Rebuild with .agents/tools/build-host-record-validator.cjs.\n' + readFileSync(dependencies.resolve('ajv/LICENSE'), 'utf8') + '*/' },
  }).outputFiles[0].text + (name === 'handover' ? `\nmodule.exports.schemaHash = ${JSON.stringify(createHash('sha256').update(JSON.stringify(schemaForHandover())).digest('hex'))};\n` : '');
  if (name === 'handover') output += `
const { schemaValidate, outsideServiceConfig } = module.exports;
const schemaHash = module.exports.schemaHash;
function validateWithNames(data) {
  const valid = schemaValidate(data);
  validateWithNames.errors = schemaValidate.errors;
  if (!valid) return false;
  const errors = [];
  if (data.outside_services?.length) {
    for (const [index, entry] of data.config.entries()) {
      if (/(?:SECRET|SERVICE_ROLE)/i.test(entry.name) && (entry.phase !== 'runtime' || entry.kind !== 'secret')) errors.push({
        instancePath: '/config/' + index,
        keyword: 'outsideServiceConfig', params: {}, message: 'service secrets must be runtime secrets'
      });
    }
  }
  for (const [index, service] of (data.outside_services || []).entries()) {
    for (const name of service.config_names) {
      const entries = data.config.filter(entry => entry.name === name);
      if (!entries.length) errors.push({
        instancePath: '/outside_services/' + index + '/config_names',
        keyword: 'configNames', params: {}, message: 'every service name must occur in config'
      });
      else if (entries.some(entry => !outsideServiceConfig(entry))) errors.push({
        instancePath: '/outside_services/' + index + '/config_names',
        keyword: 'outsideServiceConfig', params: {}, message: 'service config must keep secrets at runtime and browser settings at build time'
      });
    }
  }
  validateWithNames.errors = errors.length ? errors : null;
  return errors.length === 0;
}
validateWithNames.schemaHash = schemaHash;
module.exports = validateWithNames;
module.exports.default = validateWithNames;
`;
  const destination = `${folder}/scripts/${name}-validator.cjs`;
  if (checkOnly) {
    if (readFileSync(destination, 'utf8') !== output) throw new Error(`The bundled ${name} validator differs from its schema and build script`);
    console.log(`Bundled ${name} validator agrees with its schema and build script`);
  } else writeFileSync(destination, output);
}
bundle(ajv, ajv.compile(schema), 'host-record');
const handover = JSON.parse(readFileSync(resolve(root, 'hosting/handover.schema.json'), 'utf8'));
const pairs = new Ajv2020({ strict: false, strictNumbers: true, code: { source: true } });
const handovers = new Ajv2020({ strict: false, strictNumbers: true, allErrors: true, code: { source: true } });
handovers.addSchema(handover, 'handover');
bundle(handovers, handovers.getSchema('handover'), 'handover');
bundle(pairs, pairs.compile({
  $defs: handover.$defs,
  type: 'array', minItems: 2, maxItems: 2,
  prefixItems: [{ $ref: '#/$defs/request' }, { $ref: '#/$defs/response' }],
}), 'request-result');
