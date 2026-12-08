/* Rebuild with .agents/tools/build-host-record-validator.cjs.
The MIT License (MIT)

Copyright (c) 2015-2021 Evgeny Poberezkin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
"use strict";
var __getOwnPropNames = Object.getOwnPropertyNames;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};

// dist/runtime/ucs2length.js
var require_ucs2length = __commonJS({
  "dist/runtime/ucs2length.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    function ucs2length(str) {
      const len = str.length;
      let length = 0;
      let pos = 0;
      let value;
      while (pos < len) {
        length++;
        value = str.charCodeAt(pos++);
        if (value >= 55296 && value <= 56319 && pos < len) {
          value = str.charCodeAt(pos);
          if ((value & 64512) === 56320)
            pos++;
        }
      }
      return length;
    }
    exports2.default = ucs2length;
    ucs2length.code = 'require("ajv/dist/runtime/ucs2length").default';
  }
});

// ../fast-deep-equal/index.js
var require_fast_deep_equal = __commonJS({
  "../fast-deep-equal/index.js"(exports2, module2) {
    "use strict";
    module2.exports = function equal(a, b) {
      if (a === b) return true;
      if (a && b && typeof a == "object" && typeof b == "object") {
        if (a.constructor !== b.constructor) return false;
        var length, i, keys;
        if (Array.isArray(a)) {
          length = a.length;
          if (length != b.length) return false;
          for (i = length; i-- !== 0; )
            if (!equal(a[i], b[i])) return false;
          return true;
        }
        if (a.constructor === RegExp) return a.source === b.source && a.flags === b.flags;
        if (a.valueOf !== Object.prototype.valueOf) return a.valueOf() === b.valueOf();
        if (a.toString !== Object.prototype.toString) return a.toString() === b.toString();
        keys = Object.keys(a);
        length = keys.length;
        if (length !== Object.keys(b).length) return false;
        for (i = length; i-- !== 0; )
          if (!Object.prototype.hasOwnProperty.call(b, keys[i])) return false;
        for (i = length; i-- !== 0; ) {
          var key = keys[i];
          if (!equal(a[key], b[key])) return false;
        }
        return true;
      }
      return a !== a && b !== b;
    };
  }
});

// dist/runtime/equal.js
var require_equal = __commonJS({
  "dist/runtime/equal.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var equal = require_fast_deep_equal();
    equal.code = 'require("ajv/dist/runtime/equal").default';
    exports2.default = equal;
  }
});

// <stdin>
exports.schemaValidate = validate20;
var schema31 = { "$schema": "https://json-schema.org/draft/2020-12/schema", "title": "AI Build Kit handover v1", "description": "AI Build Kit owns hosting/handover.json and this schema. AI Host Kit vendors the published release copy unchanged. The config list declares secrets and settings by name only. Version 1.1 adds request-bound results, running commits, migration rehearsals and held releases in $defs/response; 1.0 handover files remain valid unchanged. Version 1.2 adds optional outside_services for retained application data, sign-in, files and jobs; existing handover files remain valid unchanged. Outside-service config_names must also occur in config. The shared validator applies outsideServiceConfig only to those entries: browser-visible names must be build settings and Supabase secret names must be runtime secrets. For handovers with an outside service, it also requires every config name containing SECRET or SERVICE_ROLE to be a runtime secret. Requests are defined in $defs/request. Result definitions became normative in 1.1, before any reader of results existed, so their new required fields do not require a major version. They do not add requirements to handover files. Later changes to results follow the normal version rule: a removal, changed meaning or new required field requires a new major version. Readers accept 1.x; minor versions may add optional fields outside config entries and readers report unknown fields before ignoring them. Config entries remain closed to their descriptive fields in every minor version. After publication, a removal, changed meaning or new required field needs a new major version and a supporting reader update. Free text rejects scheme URLs. Extension keys cannot contain password, passwd, secret, token, key or credential in any letter case. Reference fields accept credential-free HTTPS addresses or repository paths, without queries, fragments, user information, escapes or key text. Validation cannot detect arbitrary secrets disguised as ordinary prose.", "type": "object", "properties": { "schema_version": { "type": "string", "pattern": "^1\\.(0|[1-9][0-9]*)$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "tool": { "type": "object", "properties": { "name": { "type": "string", "minLength": 1, "pattern": "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "owner": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "successor": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["name", "owner"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:name|owner|successor)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "image": { "type": "object", "properties": { "dockerfile": { "$ref": "#/$defs/path" } }, "required": ["dockerfile"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:dockerfile)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "processes": { "type": "object", "properties": { "web": { "type": "object", "properties": { "command": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "port": { "type": "integer", "minimum": 1, "maximum": 65535 } }, "required": ["command", "port"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:command|port)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "worker": { "anyOf": [{ "type": "object", "properties": { "command": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["command"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:command)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, { "type": "null" }] }, "migrate": { "type": "object", "properties": { "command": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "when": { "const": "before-release" } }, "required": ["command", "when"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:command|when)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } } }, "required": ["web"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:web|worker|migrate)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "health": { "type": "object", "properties": { "path": { "type": "string", "minLength": 1, "pattern": "^/[^\\s?#]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "checks": { "type": "array", "items": { "type": "string", "enum": ["database", "worker"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "uniqueItems": true, "minItems": 1, "contains": { "const": "database" } }, "commit_env": { "type": "string", "minLength": 1, "pattern": "^[A-Z][A-Z0-9_]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["path", "checks", "commit_env"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:path|checks|commit_env)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "config": { "type": "array", "items": { "type": "object", "properties": { "name": { "type": "string", "minLength": 1, "pattern": "^[A-Z][A-Z0-9_]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "kind": { "type": "string", "enum": ["secret", "setting"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "phase": { "type": "string", "enum": ["build", "runtime"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "source": { "type": "string", "enum": ["generated", "person", "host"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "description": { "$ref": "#/$defs/freeText" } }, "required": ["name", "kind", "phase", "source"], "additionalProperties": false, "allOf": [{ "if": { "properties": { "kind": { "const": "secret" } }, "required": ["kind"] }, "then": { "properties": { "phase": { "const": "runtime" } } } }, { "if": { "properties": { "name": { "enum": ["AUTH_DATABASE_URL", "AUTH_SECRET_FILE", "STAFF_CLIENT_SECRET_FILE", "SMTP_PASSWORD_FILE", "SMTP_USER"] } }, "required": ["name"] }, "then": { "properties": { "kind": { "const": "secret" }, "phase": { "const": "runtime" } } } }], "description": "Declare names and where they come from. Never put values here. Secret names are supplied at runtime." } }, "postgres": { "type": "object", "properties": { "min_major": { "type": "integer", "minimum": 1 }, "extensions": { "type": "array", "items": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "uniqueItems": true }, "roles": { "type": "object", "properties": { "migrate": { "const": "owner" }, "app": { "const": "no-owner-no-bypassrls", "description": "The app role owns no table and cannot bypass row-level security." }, "auth": { "const": "no-owner-no-bypassrls" } }, "required": ["migrate", "app"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:migrate|app|auth)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "sign_in": { "type": "object", "properties": { "schema": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "tables": { "type": "array", "minItems": 1, "uniqueItems": true, "items": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "owner": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "migration": { "$ref": "#/$defs/path" }, "runtime_role": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "permissions": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["schema", "tables", "owner", "migration", "runtime_role", "permissions"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:schema|tables|owner|migration|runtime_role|permissions)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } } }, "required": ["min_major", "extensions", "roles"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:min_major|extensions|roles|sign_in)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "files": { "type": "object", "properties": { "port": { "type": "string", "enum": ["s3", "azure-blob"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "buckets": { "type": "array", "items": { "type": "object", "properties": { "name": { "type": "string", "minLength": 1, "pattern": "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "private": { "type": "boolean" }, "link_minutes": { "type": "integer", "minimum": 1 } }, "required": ["name", "private", "link_minutes"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:name|private|link_minutes)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "minItems": 1 } }, "required": ["port", "buckets"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:port|buckets)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "email": { "type": "object", "properties": { "transport": { "const": "smtp" }, "sender_domain": { "type": "string", "minLength": 1, "pattern": "^(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "inbound": { "type": "boolean" } }, "required": ["transport", "sender_domain", "inbound"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:transport|sender_domain|inbound)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "jobs": { "type": "object", "properties": { "library": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "runner": { "type": "string", "enum": ["worker", "in-app", "host-tick"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "longest_job_seconds": { "type": "integer", "minimum": 1 }, "schedules": { "type": "array", "items": { "type": "object", "properties": { "name": { "type": "string", "minLength": 1, "pattern": "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "cron": { "type": "string", "minLength": 1, "pattern": "^\\S+(?:[ \\t]+\\S+){4}$", "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["name", "cron"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:name|cron)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } } } }, "required": ["library", "runner", "longest_job_seconds", "schedules"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:library|runner|longest_job_seconds|schedules)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "sign_in": { "type": "object", "properties": { "staff": { "anyOf": [{ "type": "object", "properties": { "provider": { "type": "string", "enum": ["entra", "google", "oidc"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "directory": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "outside_refused_test": { "$ref": "#/$defs/path" }, "redirect_path": { "type": "string", "minLength": 1, "pattern": "^/[^\\s?#]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["provider", "directory", "outside_refused_test"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:provider|directory|outside_refused_test|redirect_path)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, { "type": "null" }], "description": "Null when no staff directory is used. Null with outsiders none records a template whose sign-in is not configured yet; it does not approve public access." }, "outsiders": { "type": "string", "enum": ["email-link", "none"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "staff_provider": { "enum": ["none", "microsoft", "google", "oidc"] }, "public_origin_env": { "type": "string", "pattern": "^[A-Z][A-Z0-9_]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "configuration": { "type": "object", "minProperties": 1, "propertyNames": { "type": "string", "pattern": "^[A-Z][A-Z0-9_]{0,63}$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "additionalProperties": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "secret_files": { "type": "array", "minItems": 1, "uniqueItems": true, "items": { "type": "object", "properties": { "name": { "type": "string", "pattern": "^[A-Z][A-Z0-9_]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "required_when": { "enum": ["always", "staff", "smtp-auth"] }, "description": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["name", "required_when", "description"], "additionalProperties": false, "patternProperties": { "^(?!(?:name|required_when|description)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false } } }, "host_setup": { "type": "object", "properties": { "owner": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "request": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "microsoft": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "google": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "callbacks": { "type": "object", "minProperties": 1, "additionalProperties": { "type": "string", "pattern": "^/[^\\s?#]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "properties": { "microsoft": { "type": "string", "pattern": "^/[^\\s?#]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "google": { "type": "string", "pattern": "^/[^\\s?#]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["microsoft", "google"], "patternProperties": { "^(?!(?:microsoft|google)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } } }, "required": ["owner", "request", "microsoft", "google", "callbacks"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:owner|request|microsoft|google|callbacks)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "email_link": { "type": "object", "properties": { "verification_path": { "type": "string", "pattern": "^/[^\\s?#]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "requires": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["verification_path", "requires"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:verification_path|requires)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } } }, "required": ["staff", "outsiders"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:staff|outsiders|staff_provider|public_origin_env|configuration|secret_files|host_setup|email_link)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "ai": { "type": "object", "properties": { "needed": { "type": "boolean" }, "capabilities": { "type": "array", "items": { "type": "string", "enum": ["text", "vision", "pdf"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "minItems": 1, "uniqueItems": true }, "residency": { "type": "string", "enum": ["uk", "eu", "any"], "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["needed"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "allOf": [{ "if": { "properties": { "needed": { "const": true } }, "required": ["needed"] }, "then": { "required": ["capabilities", "residency"] } }], "patternProperties": { "^(?!(?:needed|capabilities|residency)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "access": { "type": "string", "enum": ["private", "invitation", "public"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "residency": { "type": "string", "enum": ["uk", "eu", "any"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "data_risk": { "type": "array", "items": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "uniqueItems": true }, "recovery": { "type": "object", "properties": { "max_data_loss_hours": { "type": "number", "minimum": 0 }, "max_restore_hours": { "type": "number", "exclusiveMinimum": 0 } }, "required": ["max_data_loss_hours", "max_restore_hours"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:max_data_loss_hours|max_restore_hours)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "limits": { "type": "object", "properties": { "longest_request_seconds": { "type": "integer", "minimum": 1 }, "memory_mb": { "type": "integer", "minimum": 1 }, "outbound_internet": { "type": "boolean" } }, "required": ["longest_request_seconds", "memory_mb", "outbound_internet"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:longest_request_seconds|memory_mb|outbound_internet)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "previews": { "type": "object", "properties": { "wanted": { "type": "boolean" }, "data": { "const": "separate-database" } }, "required": ["wanted", "data"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:wanted|data)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "outside_services": { "type": "array", "minItems": 1, "maxItems": 1, "items": { "type": "object", "properties": { "service": { "const": "supabase" }, "provides": { "type": "array", "minItems": 1, "uniqueItems": true, "items": { "enum": ["database", "sign_in", "files", "jobs"] } }, "region": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "config_names": { "type": "array", "uniqueItems": true, "items": { "type": "string", "pattern": "^[A-Z][A-Z0-9_]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "migrations": { "type": "object", "properties": { "owner": { "const": "project" }, "command": { "$ref": "#/$defs/path" } }, "required": ["owner", "command"], "additionalProperties": false }, "sign_in_redirect_paths": { "type": "array", "uniqueItems": true, "items": { "type": "string", "pattern": "^/(?!/)[^\\s?#]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "recovery": { "const": "service" } }, "required": ["service", "provides", "config_names", "recovery"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" }, "patternProperties": { "^(?!(?:service|provides|region|config_names|migrations|sign_in_redirect_paths|recovery)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "allOf": [{ "if": { "properties": { "provides": { "contains": { "const": "database" } } }, "required": ["provides"] }, "then": { "required": ["migrations"] } }, { "if": { "properties": { "provides": { "contains": { "const": "sign_in" } } }, "required": ["provides"] }, "then": { "required": ["sign_in_redirect_paths"] } }] } } }, "required": ["schema_version", "tool", "image", "processes", "health", "config", "access", "residency", "data_risk", "recovery", "limits", "previews"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "allOf": [{ "if": { "properties": { "jobs": { "properties": { "runner": { "const": "worker" } }, "required": ["runner"] } }, "required": ["jobs"] }, "then": { "properties": { "processes": { "required": ["worker"], "properties": { "worker": { "type": "object" } } } } } }, { "if": { "properties": { "sign_in": { "properties": { "outsiders": { "const": "email-link" } }, "required": ["outsiders"] } }, "required": ["sign_in"] }, "then": { "required": ["email"] } }, { "if": { "properties": { "access": { "enum": ["private", "invitation"] } }, "required": ["access"] }, "then": { "properties": { "files": { "properties": { "buckets": { "items": { "properties": { "private": { "const": true } } } } } } } } }, { "if": { "properties": { "sign_in": { "anyOf": [{ "properties": { "staff": { "type": "object" } }, "required": ["staff"] }, { "properties": { "outsiders": { "const": "email-link" } }, "required": ["outsiders"] }] } }, "required": ["sign_in"] }, "then": { "properties": { "sign_in": { "properties": { "configuration": { "required": ["AUTH_BASE_URL", "AUTH_SECRET_FILE", "AUTH_DATABASE_URL", "STAFF_PROVIDER"] }, "secret_files": { "allOf": [{ "contains": { "properties": { "name": { "const": "AUTH_SECRET_FILE" }, "required_when": { "const": "always" } }, "required": ["name", "required_when"] } }, { "contains": { "properties": { "name": { "const": "STAFF_CLIENT_SECRET_FILE" }, "required_when": { "const": "staff" } }, "required": ["name", "required_when"] } }, { "contains": { "properties": { "name": { "const": "SMTP_PASSWORD_FILE" }, "required_when": { "const": "smtp-auth" } }, "required": ["name", "required_when"] } }] } }, "required": ["staff_provider", "public_origin_env", "configuration", "secret_files", "host_setup"] }, "config": { "allOf": [{ "contains": { "properties": { "name": { "const": "AUTH_BASE_URL" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "AUTH_SECRET_FILE" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "AUTH_DATABASE_URL" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "STAFF_PROVIDER" } }, "required": ["name"] } }] }, "postgres": { "required": ["sign_in"], "properties": { "roles": { "required": ["auth"] } } } } } }, { "if": { "properties": { "sign_in": { "properties": { "outsiders": { "const": "email-link" } }, "required": ["outsiders"] } }, "required": ["sign_in"] }, "then": { "properties": { "sign_in": { "properties": { "configuration": { "required": ["SMTP_HOST", "SMTP_PORT", "SMTP_FROM", "SMTP_USER", "SMTP_PASSWORD_FILE"] } }, "required": ["email_link"] }, "config": { "allOf": [{ "contains": { "properties": { "name": { "const": "SMTP_HOST" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "SMTP_PORT" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "SMTP_FROM" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "SMTP_USER" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "SMTP_PASSWORD_FILE" } }, "required": ["name"] } }] } } } }, { "if": { "properties": { "sign_in": { "properties": { "staff": { "type": "object" } }, "required": ["staff"] } }, "required": ["sign_in"] }, "then": { "properties": { "sign_in": { "properties": { "configuration": { "required": ["STAFF_ISSUER", "STAFF_CLIENT_ID", "STAFF_CLIENT_SECRET_FILE"] } }, "required": [] }, "config": { "allOf": [{ "contains": { "properties": { "name": { "const": "STAFF_ISSUER" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "STAFF_CLIENT_ID" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "STAFF_CLIENT_SECRET_FILE" } }, "required": ["name"] } }] } } } }, { "if": { "properties": { "sign_in": { "properties": { "staff": { "type": "object", "properties": { "provider": { "const": "entra" } }, "required": ["provider"] } }, "required": ["staff"] } }, "required": ["sign_in"] }, "then": { "properties": { "sign_in": { "properties": { "configuration": { "required": ["MICROSOFT_TENANT_ID"] } } }, "config": { "allOf": [{ "contains": { "properties": { "name": { "const": "MICROSOFT_TENANT_ID" } }, "required": ["name"] } }] } } } }, { "if": { "properties": { "sign_in": { "properties": { "staff": { "type": "object", "properties": { "provider": { "const": "google" } }, "required": ["provider"] } }, "required": ["staff"] } }, "required": ["sign_in"] }, "then": { "properties": { "sign_in": { "properties": { "configuration": { "required": ["GOOGLE_WORKSPACE_DOMAIN"] } } }, "config": { "allOf": [{ "contains": { "properties": { "name": { "const": "GOOGLE_WORKSPACE_DOMAIN" } }, "required": ["name"] } }] } } } }, { "if": { "properties": { "outside_services": { "contains": { "properties": { "provides": { "contains": { "const": "database" } } }, "required": ["provides"] } } }, "required": ["outside_services"] }, "else": { "required": ["postgres"], "properties": { "processes": { "required": ["migrate"] } } } }, { "if": { "properties": { "outside_services": { "contains": { "properties": { "provides": { "contains": { "const": "sign_in" } } }, "required": ["provides"] } } }, "required": ["outside_services"] }, "then": { "properties": { "sign_in": false } }, "else": { "required": ["sign_in"] } }, { "if": { "properties": { "outside_services": { "contains": { "properties": { "provides": { "contains": { "const": "files" } } }, "required": ["provides"] } } }, "required": ["outside_services"] }, "then": { "properties": { "files": false } } }, { "if": { "properties": { "outside_services": { "contains": { "properties": { "provides": { "contains": { "const": "jobs" } } }, "required": ["provides"] } } }, "required": ["outside_services"] }, "then": { "properties": { "jobs": false } } }], "$id": "https://github.com/gwpicard/ai-build-kit/hosting/handover.schema.json", "$defs": { "reference": { "type": "string", "maxLength": 512, "pattern": "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$", "description": "A repository path or HTTPS address without credentials, query, fragment, percent encoding or copied key material. Use an evidence file path instead of a signed address.", "allOf": [{ "not": { "pattern": "(?:[a-zA-Z][a-zA-Z0-9+.-]*://[^/\\s?#]*@|-----[bB][eE][gG][iI][nN]|(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[sS][iI][gG]|[kK][eE][yY])\\s*=|(?:AKIA|ASIA)[A-Z0-9]{16}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_-]{20,})" } }] }, "path": { "type": "string", "pattern": "^(?!.*(?:^|/)\\.\\.(?:/|$))[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "request": { "oneOf": [{ "type": "object", "properties": { "action": { "const": "preview" }, "tool": { "type": "string", "pattern": "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "handover": { "$ref": "#/$defs/path" }, "branch": { "type": "string", "pattern": "^(?!.*\\.\\.)[A-Za-z0-9_][A-Za-z0-9_./-]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "commit": { "$ref": "#/$defs/commit" }, "migration": { "type": "boolean", "default": false, "description": "True when this change carries a database migration. Omission declares no migration; callers should set this explicitly after checking the change." } }, "required": ["action", "tool", "handover", "branch", "commit"], "additionalProperties": false, "description": "Make an isolated preview of this branch at this commit and return its address and evidence reference." }, { "type": "object", "properties": { "action": { "const": "logs" }, "tool": { "type": "string", "pattern": "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "handover": { "$ref": "#/$defs/path" }, "minutes": { "type": "integer", "minimum": 1, "maximum": 1440 } }, "required": ["action", "tool", "handover", "minutes"], "additionalProperties": false, "description": "Return recent redacted logs for the named tool, covering the requested number of minutes." }, { "type": "object", "properties": { "action": { "const": "health" }, "tool": { "type": "string", "pattern": "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "handover": { "$ref": "#/$defs/path" } }, "required": ["action", "tool", "handover"], "additionalProperties": false, "description": "Check the running tool and return its result and evidence reference." }, { "type": "object", "properties": { "action": { "const": "release" }, "tool": { "type": "string", "pattern": "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "handover": { "$ref": "#/$defs/path" }, "commit": { "$ref": "#/$defs/commit" }, "migration": { "type": "boolean", "default": false, "description": "True when this change carries a database migration. Omission declares no migration; callers should set this explicitly after checking the change." } }, "required": ["action", "tool", "handover", "commit"], "additionalProperties": false, "description": "Put this merged commit live after the host side obtains the required approval and rehearses its migration." }], "description": "The four requests to AI Host Kit. A request is intent, not approval. The host owns execution and writes its own records; the build kit never writes host-record.json." }, "response": { "description": "A result echoes its request action and, for preview and release, commit and migration (false if omitted on the request). Validate the request first, then constrain this schema with const values from that request for those fields. Draft 2020-12 cannot compare values across separate documents; this schema alone validates the result shape, not the binding. All statuses require the same binding fields. Only release may be held, with one fixed reason. Results are transient and do not belong in handover.json or host-record.json.", "oneOf": [{ "type": "object", "properties": { "action": { "const": "preview" }, "status": { "enum": ["passed", "failed", "could-not-check"] }, "location": { "$ref": "#/$defs/reference" }, "evidence": { "$ref": "#/$defs/reference" }, "commit": { "$ref": "#/$defs/commit" }, "migration": { "type": "boolean" }, "rehearsal": { "$ref": "#/$defs/rehearsal" } }, "required": ["action", "status", "evidence", "commit", "migration", "rehearsal"], "additionalProperties": false, "allOf": [{ "if": { "properties": { "migration": { "const": true } }, "required": ["migration"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "enum": ["passed", "failed", "could-not-check"] } } } } }, "else": { "properties": { "rehearsal": { "properties": { "status": { "const": "not-needed" } } } } } }, { "if": { "properties": { "status": { "const": "passed" } }, "required": ["status"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "enum": ["passed", "not-needed"] } } } } } }] }, { "type": "object", "properties": { "action": { "const": "logs" }, "status": { "enum": ["passed", "failed", "could-not-check"] }, "location": { "$ref": "#/$defs/reference" }, "evidence": { "$ref": "#/$defs/reference" } }, "required": ["action", "status", "evidence"], "additionalProperties": false }, { "type": "object", "properties": { "action": { "const": "health" }, "status": { "enum": ["passed", "failed", "could-not-check"] }, "location": { "$ref": "#/$defs/reference" }, "evidence": { "$ref": "#/$defs/reference" }, "running_commit": { "anyOf": [{ "$ref": "#/$defs/commit" }, { "type": "null" }], "description": "The full commit reported by the running tool, or null when it cannot be read. This may differ from the requested commit." } }, "required": ["action", "status", "evidence", "running_commit"], "additionalProperties": false }, { "type": "object", "properties": { "action": { "const": "release" }, "status": { "enum": ["passed", "failed", "could-not-check", "held"] }, "location": { "$ref": "#/$defs/reference" }, "evidence": { "$ref": "#/$defs/reference" }, "commit": { "$ref": "#/$defs/commit" }, "migration": { "type": "boolean" }, "rehearsal": { "$ref": "#/$defs/rehearsal" }, "running_commit": { "anyOf": [{ "$ref": "#/$defs/commit" }, { "type": "null" }], "description": "The full commit reported by the running tool, or null when it cannot be read. This may differ from the requested commit." }, "reason": { "enum": ["awaiting-approval", "rehearsal-failed", "rehearsal-could-not-check", "health-failed", "health-could-not-check"] } }, "required": ["action", "status", "evidence", "commit", "migration", "running_commit", "rehearsal"], "additionalProperties": false, "allOf": [{ "if": { "properties": { "migration": { "const": true } }, "required": ["migration"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "enum": ["passed", "failed", "could-not-check"] } } } } }, "else": { "properties": { "rehearsal": { "properties": { "status": { "const": "not-needed" } } } } } }, { "if": { "properties": { "status": { "const": "held" } }, "required": ["status"] }, "then": { "required": ["reason"] }, "else": { "properties": { "reason": false } } }, { "if": { "properties": { "status": { "const": "passed" } }, "required": ["status"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "enum": ["passed", "not-needed"] } } } } } }, { "if": { "properties": { "reason": { "const": "rehearsal-failed" } }, "required": ["reason"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "const": "failed" } } } } } }, { "if": { "properties": { "reason": { "const": "rehearsal-could-not-check" } }, "required": ["reason"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "const": "could-not-check" } } } } } }] }] }, "credentialFreeValue": { "description": "Extension values contain no URLs or recognisable key material, and extension keys cannot name secrets. Arbitrary secrets can resemble ordinary prose.", "anyOf": [{ "$ref": "#/$defs/freeText" }, { "type": "object", "propertyNames": { "allOf": [{ "$ref": "#/$defs/freeText" }, { "not": { "pattern": "(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL])" } }], "pattern": "^[a-z][a-z0-9_]{0,63}$" }, "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" } }, { "type": "array", "items": { "$ref": "#/$defs/credentialFreeValue" } }, { "type": ["number", "boolean", "null"] }] }, "freeText": { "type": "string", "not": { "pattern": "(?:[a-zA-Z][a-zA-Z0-9+.-]*://[^/\\s?#]*@|-----[bB][eE][gG][iI][nN]|(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[sS][iI][gG]|[kK][eE][yY])\\s*=|(?:AKIA|ASIA)[A-Z0-9]{16}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_-]{20,})|[A-Za-z][A-Za-z0-9+.-]*://" } }, "commit": { "type": "string", "minLength": 40, "maxLength": 40, "pattern": "^[a-f0-9]{40}$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "rehearsal": { "type": "object", "properties": { "status": { "enum": ["passed", "failed", "not-needed", "could-not-check"] }, "evidence": { "$ref": "#/$defs/reference" } }, "required": ["status", "evidence"], "additionalProperties": false, "description": "Every preview and release result reports the database rehearsal outcome for this commit, with an evidence reference. With no migration, the outcome is not-needed; with a migration, not-needed is refused. A passed result requires a passed or not-needed rehearsal. Evidence accepts the same credential-free HTTPS addresses or repository paths as other reference fields. Reverting code does not reverse database changes." }, "outsideServiceConfig": { "type": "object", "allOf": [{ "if": { "properties": { "name": { "pattern": "^NEXT_PUBLIC_" } }, "required": ["name"] }, "then": { "properties": { "kind": { "const": "setting" }, "phase": { "const": "build" }, "name": { "not": { "pattern": "(?:SECRET|SERVICE_ROLE)" } } } } }, { "if": { "properties": { "name": { "enum": ["SUPABASE_SECRET_KEY", "SUPABASE_SERVICE_ROLE_KEY"] } }, "required": ["name"] }, "then": { "properties": { "kind": { "const": "secret" }, "phase": { "const": "runtime" } } } }] } }, "patternProperties": { "^(?!(?:schema_version|tool|image|processes|health|config|postgres|files|email|jobs|sign_in|ai|access|residency|data_risk|recovery|limits|previews)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } };
var pattern4 = new RegExp("(?:[a-zA-Z][a-zA-Z0-9+.-]*://[^/\\s?#]*@|-----[bB][eE][gG][iI][nN]|(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[sS][iI][gG]|[kK][eE][yY])\\s*=|(?:AKIA|ASIA)[A-Z0-9]{16}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_-]{20,})|[A-Za-z][A-Za-z0-9+.-]*://", "u");
var pattern5 = new RegExp("^[a-z][a-z0-9_]{0,63}$", "u");
var pattern6 = new RegExp("^(?!(?:schema_version|tool|image|processes|health|config|postgres|files|email|jobs|sign_in|ai|access|residency|data_risk|recovery|limits|previews)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern12 = new RegExp("^1\\.(0|[1-9][0-9]*)$", "u");
var pattern15 = new RegExp("^(?!(?:name|owner|successor)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern17 = new RegExp("^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "u");
var pattern23 = new RegExp("^(?!(?:dockerfile)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern29 = new RegExp("^(?!(?:web|worker|migrate)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern32 = new RegExp("^(?!(?:command|port)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern37 = new RegExp("^(?!(?:command)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern42 = new RegExp("^(?!(?:command|when)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern48 = new RegExp("^(?!(?:path|checks|commit_env)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern50 = new RegExp("^/[^\\s?#]*$", "u");
var pattern53 = new RegExp("^[A-Z][A-Z0-9_]*$", "u");
var pattern63 = new RegExp("^(?!(?:min_major|extensions|roles|sign_in)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern67 = new RegExp("^(?!(?:migrate|app|auth)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern71 = new RegExp("^(?!(?:schema|tables|owner|migration|runtime_role|permissions)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern81 = new RegExp("^(?!(?:port|buckets)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern85 = new RegExp("^(?!(?:name|private|link_minutes)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern92 = new RegExp("^(?!(?:transport|sender_domain|inbound)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern94 = new RegExp("^(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}$", "u");
var pattern98 = new RegExp("^(?!(?:library|runner|longest_job_seconds|schedules)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern103 = new RegExp("^(?!(?:name|cron)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern107 = new RegExp("^\\S+(?:[ \\t]+\\S+){4}$", "u");
var pattern112 = new RegExp("^(?!(?:staff|outsiders|staff_provider|public_origin_env|configuration|secret_files|host_setup|email_link)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern115 = new RegExp("^(?!(?:provider|directory|outside_refused_test|redirect_path)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern125 = new RegExp("^[A-Z][A-Z0-9_]{0,63}$", "u");
var pattern127 = new RegExp("^(?!(?:name|required_when|description)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern134 = new RegExp("^(?!(?:owner|request|microsoft|google|callbacks)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern141 = new RegExp("^(?!(?:microsoft|google)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern152 = new RegExp("^(?!(?:verification_path|requires)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern160 = new RegExp("^(?!(?:needed|capabilities|residency)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern169 = new RegExp("^(?!(?:max_data_loss_hours|max_restore_hours)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern173 = new RegExp("^(?!(?:longest_request_seconds|memory_mb|outbound_internet)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern177 = new RegExp("^(?!(?:wanted|data)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern181 = new RegExp("^(?!(?:service|provides|region|config_names|migrations|sign_in_redirect_paths|recovery)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*", "u");
var pattern186 = new RegExp("^/(?!/)[^\\s?#]*$", "u");
var func1 = Object.prototype.hasOwnProperty;
var func2 = require_ucs2length().default;
var func0 = require_equal().default;
var schema33 = { "description": "Extension values contain no URLs or recognisable key material, and extension keys cannot name secrets. Arbitrary secrets can resemble ordinary prose.", "anyOf": [{ "$ref": "#/$defs/freeText" }, { "type": "object", "propertyNames": { "allOf": [{ "$ref": "#/$defs/freeText" }, { "not": { "pattern": "(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL])" } }], "pattern": "^[a-z][a-z0-9_]{0,63}$" }, "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" } }, { "type": "array", "items": { "$ref": "#/$defs/credentialFreeValue" } }, { "type": ["number", "boolean", "null"] }] };
var pattern9 = new RegExp("(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL])", "u");
var wrapper0 = { validate: validate21 };
function validate21(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
  let vErrors = null;
  let errors = 0;
  const evaluated0 = validate21.evaluated;
  if (evaluated0.dynamicProps) {
    evaluated0.props = void 0;
  }
  if (evaluated0.dynamicItems) {
    evaluated0.items = void 0;
  }
  const _errs0 = errors;
  let valid0 = false;
  const _errs1 = errors;
  if (typeof data !== "string") {
    const err0 = { instancePath, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
    if (vErrors === null) {
      vErrors = [err0];
    } else {
      vErrors.push(err0);
    }
    errors++;
  }
  const _errs4 = errors;
  const _errs5 = errors;
  if (typeof data === "string") {
    if (!pattern4.test(data)) {
      const err1 = {};
      if (vErrors === null) {
        vErrors = [err1];
      } else {
        vErrors.push(err1);
      }
      errors++;
    }
  }
  var valid2 = _errs5 === errors;
  if (valid2) {
    const err2 = { instancePath, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
    if (vErrors === null) {
      vErrors = [err2];
    } else {
      vErrors.push(err2);
    }
    errors++;
  } else {
    errors = _errs4;
    if (vErrors !== null) {
      if (_errs4) {
        vErrors.length = _errs4;
      } else {
        vErrors = null;
      }
    }
  }
  var _valid0 = _errs1 === errors;
  valid0 = valid0 || _valid0;
  const _errs6 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    for (const key0 in data) {
      const _errs8 = errors;
      if (typeof key0 !== "string") {
        const err3 = { instancePath, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key0 };
        if (vErrors === null) {
          vErrors = [err3];
        } else {
          vErrors.push(err3);
        }
        errors++;
      }
      const _errs12 = errors;
      const _errs13 = errors;
      if (typeof key0 === "string") {
        if (!pattern4.test(key0)) {
          const err4 = {};
          if (vErrors === null) {
            vErrors = [err4];
          } else {
            vErrors.push(err4);
          }
          errors++;
        }
      }
      var valid6 = _errs13 === errors;
      if (valid6) {
        const err5 = { instancePath, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key0 };
        if (vErrors === null) {
          vErrors = [err5];
        } else {
          vErrors.push(err5);
        }
        errors++;
      } else {
        errors = _errs12;
        if (vErrors !== null) {
          if (_errs12) {
            vErrors.length = _errs12;
          } else {
            vErrors = null;
          }
        }
      }
      const _errs15 = errors;
      const _errs16 = errors;
      if (typeof key0 === "string") {
        if (!pattern9.test(key0)) {
          const err6 = {};
          if (vErrors === null) {
            vErrors = [err6];
          } else {
            vErrors.push(err6);
          }
          errors++;
        }
      }
      var valid7 = _errs16 === errors;
      if (valid7) {
        const err7 = { instancePath, schemaPath: "#/anyOf/1/propertyNames/allOf/1/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key0 };
        if (vErrors === null) {
          vErrors = [err7];
        } else {
          vErrors.push(err7);
        }
        errors++;
      } else {
        errors = _errs15;
        if (vErrors !== null) {
          if (_errs15) {
            vErrors.length = _errs15;
          } else {
            vErrors = null;
          }
        }
      }
      if (typeof key0 === "string") {
        if (!pattern5.test(key0)) {
          const err8 = { instancePath, schemaPath: "#/anyOf/1/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key0 };
          if (vErrors === null) {
            vErrors = [err8];
          } else {
            vErrors.push(err8);
          }
          errors++;
        }
      }
      var valid3 = _errs8 === errors;
      if (!valid3) {
        const err9 = { instancePath, schemaPath: "#/anyOf/1/propertyNames", keyword: "propertyNames", params: { propertyName: key0 }, message: "property name must be valid" };
        if (vErrors === null) {
          vErrors = [err9];
        } else {
          vErrors.push(err9);
        }
        errors++;
      }
    }
    for (const key1 in data) {
      if (!wrapper0.validate(data[key1], { instancePath: instancePath + "/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data, parentDataProperty: key1, rootData, dynamicAnchors })) {
        vErrors = vErrors === null ? wrapper0.validate.errors : vErrors.concat(wrapper0.validate.errors);
        errors = vErrors.length;
      }
    }
  } else {
    const err10 = { instancePath, schemaPath: "#/anyOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    if (vErrors === null) {
      vErrors = [err10];
    } else {
      vErrors.push(err10);
    }
    errors++;
  }
  var _valid0 = _errs6 === errors;
  valid0 = valid0 || _valid0;
  if (_valid0) {
    var props1 = true;
  }
  const _errs19 = errors;
  if (Array.isArray(data)) {
    const len0 = data.length;
    for (let i0 = 0; i0 < len0; i0++) {
      if (!wrapper0.validate(data[i0], { instancePath: instancePath + "/" + i0, parentData: data, parentDataProperty: i0, rootData, dynamicAnchors })) {
        vErrors = vErrors === null ? wrapper0.validate.errors : vErrors.concat(wrapper0.validate.errors);
        errors = vErrors.length;
      }
    }
  } else {
    const err11 = { instancePath, schemaPath: "#/anyOf/2/type", keyword: "type", params: { type: "array" }, message: "must be array" };
    if (vErrors === null) {
      vErrors = [err11];
    } else {
      vErrors.push(err11);
    }
    errors++;
  }
  var _valid0 = _errs19 === errors;
  valid0 = valid0 || _valid0;
  if (_valid0) {
    var items2 = true;
  }
  const _errs22 = errors;
  if (!(typeof data == "number" && isFinite(data)) && typeof data !== "boolean" && data !== null) {
    const err12 = { instancePath, schemaPath: "#/anyOf/3/type", keyword: "type", params: { type: schema33.anyOf[3].type }, message: "must be number,boolean,null" };
    if (vErrors === null) {
      vErrors = [err12];
    } else {
      vErrors.push(err12);
    }
    errors++;
  }
  var _valid0 = _errs22 === errors;
  valid0 = valid0 || _valid0;
  if (!valid0) {
    const err13 = { instancePath, schemaPath: "#/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
    if (vErrors === null) {
      vErrors = [err13];
    } else {
      vErrors.push(err13);
    }
    errors++;
  } else {
    errors = _errs0;
    if (vErrors !== null) {
      if (_errs0) {
        vErrors.length = _errs0;
      } else {
        vErrors = null;
      }
    }
  }
  validate21.errors = vErrors;
  evaluated0.props = props1;
  evaluated0.items = items2;
  return errors === 0;
}
validate21.evaluated = { "dynamicProps": true, "dynamicItems": true };
var pattern25 = new RegExp("^(?!.*(?:^|/)\\.\\.(?:/|$))[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*$", "u");
function validate25(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
  let vErrors = null;
  let errors = 0;
  const evaluated0 = validate25.evaluated;
  if (evaluated0.dynamicProps) {
    evaluated0.props = void 0;
  }
  if (evaluated0.dynamicItems) {
    evaluated0.items = void 0;
  }
  if (typeof data !== "string") {
    const err0 = { instancePath, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
    if (vErrors === null) {
      vErrors = [err0];
    } else {
      vErrors.push(err0);
    }
    errors++;
  }
  const _errs4 = errors;
  const _errs5 = errors;
  if (typeof data === "string") {
    if (!pattern4.test(data)) {
      const err1 = {};
      if (vErrors === null) {
        vErrors = [err1];
      } else {
        vErrors.push(err1);
      }
      errors++;
    }
  }
  var valid2 = _errs5 === errors;
  if (valid2) {
    const err2 = { instancePath, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
    if (vErrors === null) {
      vErrors = [err2];
    } else {
      vErrors.push(err2);
    }
    errors++;
  } else {
    errors = _errs4;
    if (vErrors !== null) {
      if (_errs4) {
        vErrors.length = _errs4;
      } else {
        vErrors = null;
      }
    }
  }
  if (typeof data === "string") {
    if (!pattern25.test(data)) {
      const err3 = { instancePath, schemaPath: "#/pattern", keyword: "pattern", params: { pattern: "^(?!.*(?:^|/)\\.\\.(?:/|$))[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*$" }, message: 'must match pattern "^(?!.*(?:^|/)\\.\\.(?:/|$))[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*$"' };
      if (vErrors === null) {
        vErrors = [err3];
      } else {
        vErrors.push(err3);
      }
      errors++;
    }
  } else {
    const err4 = { instancePath, schemaPath: "#/type", keyword: "type", params: { type: "string" }, message: "must be string" };
    if (vErrors === null) {
      vErrors = [err4];
    } else {
      vErrors.push(err4);
    }
    errors++;
  }
  validate25.errors = vErrors;
  return errors === 0;
}
validate25.evaluated = { "dynamicProps": false, "dynamicItems": false };
function validate20(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
  ;
  let vErrors = null;
  let errors = 0;
  const evaluated0 = validate20.evaluated;
  if (evaluated0.dynamicProps) {
    evaluated0.props = void 0;
  }
  if (evaluated0.dynamicItems) {
    evaluated0.items = void 0;
  }
  const _errs2 = errors;
  let valid1 = true;
  const _errs3 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing0;
    if (data.jobs === void 0 && (missing0 = "jobs")) {
      const err0 = {};
      if (vErrors === null) {
        vErrors = [err0];
      } else {
        vErrors.push(err0);
      }
      errors++;
    } else {
      if (data.jobs !== void 0) {
        let data0 = data.jobs;
        if (data0 && typeof data0 == "object" && !Array.isArray(data0)) {
          let missing1;
          if (data0.runner === void 0 && (missing1 = "runner")) {
            const err1 = {};
            if (vErrors === null) {
              vErrors = [err1];
            } else {
              vErrors.push(err1);
            }
            errors++;
          } else {
            if (data0.runner !== void 0) {
              if ("worker" !== data0.runner) {
                const err2 = {};
                if (vErrors === null) {
                  vErrors = [err2];
                } else {
                  vErrors.push(err2);
                }
                errors++;
              }
            }
          }
        }
      }
    }
  }
  var _valid0 = _errs3 === errors;
  errors = _errs2;
  if (vErrors !== null) {
    if (_errs2) {
      vErrors.length = _errs2;
    } else {
      vErrors = null;
    }
  }
  if (_valid0) {
    const _errs6 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.processes !== void 0) {
        let data2 = data.processes;
        if (data2 && typeof data2 == "object" && !Array.isArray(data2)) {
          if (data2.worker === void 0) {
            const err3 = { instancePath: instancePath + "/processes", schemaPath: "#/allOf/0/then/properties/processes/required", keyword: "required", params: { missingProperty: "worker" }, message: "must have required property 'worker'" };
            if (vErrors === null) {
              vErrors = [err3];
            } else {
              vErrors.push(err3);
            }
            errors++;
          }
          if (data2.worker !== void 0) {
            let data3 = data2.worker;
            if (!(data3 && typeof data3 == "object" && !Array.isArray(data3))) {
              const err4 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/allOf/0/then/properties/processes/properties/worker/type", keyword: "type", params: { type: "object" }, message: "must be object" };
              if (vErrors === null) {
                vErrors = [err4];
              } else {
                vErrors.push(err4);
              }
              errors++;
            }
          }
        }
      }
    }
    var _valid0 = _errs6 === errors;
    valid1 = _valid0;
    if (valid1) {
      var props0 = {};
      props0.processes = true;
      props0.jobs = true;
    }
  }
  if (!valid1) {
    const err5 = { instancePath, schemaPath: "#/allOf/0/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    if (vErrors === null) {
      vErrors = [err5];
    } else {
      vErrors.push(err5);
    }
    errors++;
  }
  const _errs11 = errors;
  let valid6 = true;
  const _errs12 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing2;
    if (data.sign_in === void 0 && (missing2 = "sign_in")) {
      const err6 = {};
      if (vErrors === null) {
        vErrors = [err6];
      } else {
        vErrors.push(err6);
      }
      errors++;
    } else {
      if (data.sign_in !== void 0) {
        let data4 = data.sign_in;
        if (data4 && typeof data4 == "object" && !Array.isArray(data4)) {
          let missing3;
          if (data4.outsiders === void 0 && (missing3 = "outsiders")) {
            const err7 = {};
            if (vErrors === null) {
              vErrors = [err7];
            } else {
              vErrors.push(err7);
            }
            errors++;
          } else {
            if (data4.outsiders !== void 0) {
              if ("email-link" !== data4.outsiders) {
                const err8 = {};
                if (vErrors === null) {
                  vErrors = [err8];
                } else {
                  vErrors.push(err8);
                }
                errors++;
              }
            }
          }
        }
      }
    }
  }
  var _valid1 = _errs12 === errors;
  errors = _errs11;
  if (vErrors !== null) {
    if (_errs11) {
      vErrors.length = _errs11;
    } else {
      vErrors = null;
    }
  }
  if (_valid1) {
    const _errs15 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.email === void 0) {
        const err9 = { instancePath, schemaPath: "#/allOf/1/then/required", keyword: "required", params: { missingProperty: "email" }, message: "must have required property 'email'" };
        if (vErrors === null) {
          vErrors = [err9];
        } else {
          vErrors.push(err9);
        }
        errors++;
      }
    }
    var _valid1 = _errs15 === errors;
    valid6 = _valid1;
  }
  if (!valid6) {
    const err10 = { instancePath, schemaPath: "#/allOf/1/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    if (vErrors === null) {
      vErrors = [err10];
    } else {
      vErrors.push(err10);
    }
    errors++;
  }
  if (props0 !== true) {
    props0 = props0 || {};
    props0.sign_in = true;
  }
  const _errs17 = errors;
  let valid9 = true;
  const _errs18 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing4;
    if (data.access === void 0 && (missing4 = "access")) {
      const err11 = {};
      if (vErrors === null) {
        vErrors = [err11];
      } else {
        vErrors.push(err11);
      }
      errors++;
    } else {
      if (data.access !== void 0) {
        let data6 = data.access;
        if (!(data6 === "private" || data6 === "invitation")) {
          const err12 = {};
          if (vErrors === null) {
            vErrors = [err12];
          } else {
            vErrors.push(err12);
          }
          errors++;
        }
      }
    }
  }
  var _valid2 = _errs18 === errors;
  errors = _errs17;
  if (vErrors !== null) {
    if (_errs17) {
      vErrors.length = _errs17;
    } else {
      vErrors = null;
    }
  }
  if (_valid2) {
    const _errs20 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.files !== void 0) {
        let data7 = data.files;
        if (data7 && typeof data7 == "object" && !Array.isArray(data7)) {
          if (data7.buckets !== void 0) {
            let data8 = data7.buckets;
            if (Array.isArray(data8)) {
              const len0 = data8.length;
              for (let i0 = 0; i0 < len0; i0++) {
                let data9 = data8[i0];
                if (data9 && typeof data9 == "object" && !Array.isArray(data9)) {
                  if (data9.private !== void 0) {
                    if (true !== data9.private) {
                      const err13 = { instancePath: instancePath + "/files/buckets/" + i0 + "/private", schemaPath: "#/allOf/2/then/properties/files/properties/buckets/items/properties/private/const", keyword: "const", params: { allowedValue: true }, message: "must be equal to constant" };
                      if (vErrors === null) {
                        vErrors = [err13];
                      } else {
                        vErrors.push(err13);
                      }
                      errors++;
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    var _valid2 = _errs20 === errors;
    valid9 = _valid2;
    if (valid9) {
      var props1 = {};
      props1.files = true;
      props1.access = true;
    }
  }
  if (!valid9) {
    const err14 = { instancePath, schemaPath: "#/allOf/2/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    if (vErrors === null) {
      vErrors = [err14];
    } else {
      vErrors.push(err14);
    }
    errors++;
  }
  if (props0 !== true && props1 !== void 0) {
    if (props1 === true) {
      props0 = true;
    } else {
      props0 = props0 || {};
      Object.assign(props0, props1);
    }
  }
  const _errs26 = errors;
  let valid16 = true;
  const _errs27 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing5;
    if (data.sign_in === void 0 && (missing5 = "sign_in")) {
      const err15 = {};
      if (vErrors === null) {
        vErrors = [err15];
      } else {
        vErrors.push(err15);
      }
      errors++;
    } else {
      if (data.sign_in !== void 0) {
        let data11 = data.sign_in;
        const _errs29 = errors;
        let valid18 = false;
        const _errs30 = errors;
        if (data11 && typeof data11 == "object" && !Array.isArray(data11)) {
          let missing6;
          if (data11.staff === void 0 && (missing6 = "staff")) {
            const err16 = {};
            if (vErrors === null) {
              vErrors = [err16];
            } else {
              vErrors.push(err16);
            }
            errors++;
          } else {
            if (data11.staff !== void 0) {
              let data12 = data11.staff;
              if (!(data12 && typeof data12 == "object" && !Array.isArray(data12))) {
                const err17 = {};
                if (vErrors === null) {
                  vErrors = [err17];
                } else {
                  vErrors.push(err17);
                }
                errors++;
              }
            }
          }
        }
        var _valid4 = _errs30 === errors;
        valid18 = valid18 || _valid4;
        if (_valid4) {
          var props2 = {};
          props2.staff = true;
        }
        const _errs33 = errors;
        if (data11 && typeof data11 == "object" && !Array.isArray(data11)) {
          let missing7;
          if (data11.outsiders === void 0 && (missing7 = "outsiders")) {
            const err18 = {};
            if (vErrors === null) {
              vErrors = [err18];
            } else {
              vErrors.push(err18);
            }
            errors++;
          } else {
            if (data11.outsiders !== void 0) {
              if ("email-link" !== data11.outsiders) {
                const err19 = {};
                if (vErrors === null) {
                  vErrors = [err19];
                } else {
                  vErrors.push(err19);
                }
                errors++;
              }
            }
          }
        }
        var _valid4 = _errs33 === errors;
        valid18 = valid18 || _valid4;
        if (_valid4) {
          if (props2 !== true) {
            props2 = props2 || {};
            props2.outsiders = true;
          }
        }
        if (!valid18) {
          const err20 = {};
          if (vErrors === null) {
            vErrors = [err20];
          } else {
            vErrors.push(err20);
          }
          errors++;
        } else {
          errors = _errs29;
          if (vErrors !== null) {
            if (_errs29) {
              vErrors.length = _errs29;
            } else {
              vErrors = null;
            }
          }
        }
      }
    }
  }
  var _valid3 = _errs27 === errors;
  errors = _errs26;
  if (vErrors !== null) {
    if (_errs26) {
      vErrors.length = _errs26;
    } else {
      vErrors = null;
    }
  }
  if (_valid3) {
    const _errs35 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.sign_in !== void 0) {
        let data14 = data.sign_in;
        if (data14 && typeof data14 == "object" && !Array.isArray(data14)) {
          if (data14.staff_provider === void 0) {
            const err21 = { instancePath: instancePath + "/sign_in", schemaPath: "#/allOf/3/then/properties/sign_in/required", keyword: "required", params: { missingProperty: "staff_provider" }, message: "must have required property 'staff_provider'" };
            if (vErrors === null) {
              vErrors = [err21];
            } else {
              vErrors.push(err21);
            }
            errors++;
          }
          if (data14.public_origin_env === void 0) {
            const err22 = { instancePath: instancePath + "/sign_in", schemaPath: "#/allOf/3/then/properties/sign_in/required", keyword: "required", params: { missingProperty: "public_origin_env" }, message: "must have required property 'public_origin_env'" };
            if (vErrors === null) {
              vErrors = [err22];
            } else {
              vErrors.push(err22);
            }
            errors++;
          }
          if (data14.configuration === void 0) {
            const err23 = { instancePath: instancePath + "/sign_in", schemaPath: "#/allOf/3/then/properties/sign_in/required", keyword: "required", params: { missingProperty: "configuration" }, message: "must have required property 'configuration'" };
            if (vErrors === null) {
              vErrors = [err23];
            } else {
              vErrors.push(err23);
            }
            errors++;
          }
          if (data14.secret_files === void 0) {
            const err24 = { instancePath: instancePath + "/sign_in", schemaPath: "#/allOf/3/then/properties/sign_in/required", keyword: "required", params: { missingProperty: "secret_files" }, message: "must have required property 'secret_files'" };
            if (vErrors === null) {
              vErrors = [err24];
            } else {
              vErrors.push(err24);
            }
            errors++;
          }
          if (data14.host_setup === void 0) {
            const err25 = { instancePath: instancePath + "/sign_in", schemaPath: "#/allOf/3/then/properties/sign_in/required", keyword: "required", params: { missingProperty: "host_setup" }, message: "must have required property 'host_setup'" };
            if (vErrors === null) {
              vErrors = [err25];
            } else {
              vErrors.push(err25);
            }
            errors++;
          }
          if (data14.configuration !== void 0) {
            let data15 = data14.configuration;
            if (data15 && typeof data15 == "object" && !Array.isArray(data15)) {
              if (data15.AUTH_BASE_URL === void 0) {
                const err26 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/allOf/3/then/properties/sign_in/properties/configuration/required", keyword: "required", params: { missingProperty: "AUTH_BASE_URL" }, message: "must have required property 'AUTH_BASE_URL'" };
                if (vErrors === null) {
                  vErrors = [err26];
                } else {
                  vErrors.push(err26);
                }
                errors++;
              }
              if (data15.AUTH_SECRET_FILE === void 0) {
                const err27 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/allOf/3/then/properties/sign_in/properties/configuration/required", keyword: "required", params: { missingProperty: "AUTH_SECRET_FILE" }, message: "must have required property 'AUTH_SECRET_FILE'" };
                if (vErrors === null) {
                  vErrors = [err27];
                } else {
                  vErrors.push(err27);
                }
                errors++;
              }
              if (data15.AUTH_DATABASE_URL === void 0) {
                const err28 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/allOf/3/then/properties/sign_in/properties/configuration/required", keyword: "required", params: { missingProperty: "AUTH_DATABASE_URL" }, message: "must have required property 'AUTH_DATABASE_URL'" };
                if (vErrors === null) {
                  vErrors = [err28];
                } else {
                  vErrors.push(err28);
                }
                errors++;
              }
              if (data15.STAFF_PROVIDER === void 0) {
                const err29 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/allOf/3/then/properties/sign_in/properties/configuration/required", keyword: "required", params: { missingProperty: "STAFF_PROVIDER" }, message: "must have required property 'STAFF_PROVIDER'" };
                if (vErrors === null) {
                  vErrors = [err29];
                } else {
                  vErrors.push(err29);
                }
                errors++;
              }
            }
          }
          if (data14.secret_files !== void 0) {
            let data16 = data14.secret_files;
            if (Array.isArray(data16)) {
              const _errs40 = errors;
              const len1 = data16.length;
              for (let i1 = 0; i1 < len1; i1++) {
                let data17 = data16[i1];
                const _errs41 = errors;
                if (data17 && typeof data17 == "object" && !Array.isArray(data17)) {
                  if (data17.name === void 0) {
                    const err30 = { instancePath: instancePath + "/sign_in/secret_files/" + i1, schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/0/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                    if (vErrors === null) {
                      vErrors = [err30];
                    } else {
                      vErrors.push(err30);
                    }
                    errors++;
                  }
                  if (data17.required_when === void 0) {
                    const err31 = { instancePath: instancePath + "/sign_in/secret_files/" + i1, schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/0/contains/required", keyword: "required", params: { missingProperty: "required_when" }, message: "must have required property 'required_when'" };
                    if (vErrors === null) {
                      vErrors = [err31];
                    } else {
                      vErrors.push(err31);
                    }
                    errors++;
                  }
                  if (data17.name !== void 0) {
                    if ("AUTH_SECRET_FILE" !== data17.name) {
                      const err32 = { instancePath: instancePath + "/sign_in/secret_files/" + i1 + "/name", schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/0/contains/properties/name/const", keyword: "const", params: { allowedValue: "AUTH_SECRET_FILE" }, message: "must be equal to constant" };
                      if (vErrors === null) {
                        vErrors = [err32];
                      } else {
                        vErrors.push(err32);
                      }
                      errors++;
                    }
                  }
                  if (data17.required_when !== void 0) {
                    if ("always" !== data17.required_when) {
                      const err33 = { instancePath: instancePath + "/sign_in/secret_files/" + i1 + "/required_when", schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/0/contains/properties/required_when/const", keyword: "const", params: { allowedValue: "always" }, message: "must be equal to constant" };
                      if (vErrors === null) {
                        vErrors = [err33];
                      } else {
                        vErrors.push(err33);
                      }
                      errors++;
                    }
                  }
                }
                var valid24 = _errs41 === errors;
                if (valid24) {
                  break;
                }
              }
              if (!valid24) {
                const err34 = { instancePath: instancePath + "/sign_in/secret_files", schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/0/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
                if (vErrors === null) {
                  vErrors = [err34];
                } else {
                  vErrors.push(err34);
                }
                errors++;
              } else {
                errors = _errs40;
                if (vErrors !== null) {
                  if (_errs40) {
                    vErrors.length = _errs40;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
            if (Array.isArray(data16)) {
              const _errs45 = errors;
              const len2 = data16.length;
              for (let i2 = 0; i2 < len2; i2++) {
                let data20 = data16[i2];
                const _errs46 = errors;
                if (data20 && typeof data20 == "object" && !Array.isArray(data20)) {
                  if (data20.name === void 0) {
                    const err35 = { instancePath: instancePath + "/sign_in/secret_files/" + i2, schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/1/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                    if (vErrors === null) {
                      vErrors = [err35];
                    } else {
                      vErrors.push(err35);
                    }
                    errors++;
                  }
                  if (data20.required_when === void 0) {
                    const err36 = { instancePath: instancePath + "/sign_in/secret_files/" + i2, schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/1/contains/required", keyword: "required", params: { missingProperty: "required_when" }, message: "must have required property 'required_when'" };
                    if (vErrors === null) {
                      vErrors = [err36];
                    } else {
                      vErrors.push(err36);
                    }
                    errors++;
                  }
                  if (data20.name !== void 0) {
                    if ("STAFF_CLIENT_SECRET_FILE" !== data20.name) {
                      const err37 = { instancePath: instancePath + "/sign_in/secret_files/" + i2 + "/name", schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/1/contains/properties/name/const", keyword: "const", params: { allowedValue: "STAFF_CLIENT_SECRET_FILE" }, message: "must be equal to constant" };
                      if (vErrors === null) {
                        vErrors = [err37];
                      } else {
                        vErrors.push(err37);
                      }
                      errors++;
                    }
                  }
                  if (data20.required_when !== void 0) {
                    if ("staff" !== data20.required_when) {
                      const err38 = { instancePath: instancePath + "/sign_in/secret_files/" + i2 + "/required_when", schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/1/contains/properties/required_when/const", keyword: "const", params: { allowedValue: "staff" }, message: "must be equal to constant" };
                      if (vErrors === null) {
                        vErrors = [err38];
                      } else {
                        vErrors.push(err38);
                      }
                      errors++;
                    }
                  }
                }
                var valid26 = _errs46 === errors;
                if (valid26) {
                  break;
                }
              }
              if (!valid26) {
                const err39 = { instancePath: instancePath + "/sign_in/secret_files", schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/1/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
                if (vErrors === null) {
                  vErrors = [err39];
                } else {
                  vErrors.push(err39);
                }
                errors++;
              } else {
                errors = _errs45;
                if (vErrors !== null) {
                  if (_errs45) {
                    vErrors.length = _errs45;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
            if (Array.isArray(data16)) {
              const _errs50 = errors;
              const len3 = data16.length;
              for (let i3 = 0; i3 < len3; i3++) {
                let data23 = data16[i3];
                const _errs51 = errors;
                if (data23 && typeof data23 == "object" && !Array.isArray(data23)) {
                  if (data23.name === void 0) {
                    const err40 = { instancePath: instancePath + "/sign_in/secret_files/" + i3, schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/2/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                    if (vErrors === null) {
                      vErrors = [err40];
                    } else {
                      vErrors.push(err40);
                    }
                    errors++;
                  }
                  if (data23.required_when === void 0) {
                    const err41 = { instancePath: instancePath + "/sign_in/secret_files/" + i3, schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/2/contains/required", keyword: "required", params: { missingProperty: "required_when" }, message: "must have required property 'required_when'" };
                    if (vErrors === null) {
                      vErrors = [err41];
                    } else {
                      vErrors.push(err41);
                    }
                    errors++;
                  }
                  if (data23.name !== void 0) {
                    if ("SMTP_PASSWORD_FILE" !== data23.name) {
                      const err42 = { instancePath: instancePath + "/sign_in/secret_files/" + i3 + "/name", schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/2/contains/properties/name/const", keyword: "const", params: { allowedValue: "SMTP_PASSWORD_FILE" }, message: "must be equal to constant" };
                      if (vErrors === null) {
                        vErrors = [err42];
                      } else {
                        vErrors.push(err42);
                      }
                      errors++;
                    }
                  }
                  if (data23.required_when !== void 0) {
                    if ("smtp-auth" !== data23.required_when) {
                      const err43 = { instancePath: instancePath + "/sign_in/secret_files/" + i3 + "/required_when", schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/2/contains/properties/required_when/const", keyword: "const", params: { allowedValue: "smtp-auth" }, message: "must be equal to constant" };
                      if (vErrors === null) {
                        vErrors = [err43];
                      } else {
                        vErrors.push(err43);
                      }
                      errors++;
                    }
                  }
                }
                var valid28 = _errs51 === errors;
                if (valid28) {
                  break;
                }
              }
              if (!valid28) {
                const err44 = { instancePath: instancePath + "/sign_in/secret_files", schemaPath: "#/allOf/3/then/properties/sign_in/properties/secret_files/allOf/2/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
                if (vErrors === null) {
                  vErrors = [err44];
                } else {
                  vErrors.push(err44);
                }
                errors++;
              } else {
                errors = _errs50;
                if (vErrors !== null) {
                  if (_errs50) {
                    vErrors.length = _errs50;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
          }
        }
      }
      if (data.config !== void 0) {
        let data26 = data.config;
        if (Array.isArray(data26)) {
          const _errs56 = errors;
          const len4 = data26.length;
          for (let i4 = 0; i4 < len4; i4++) {
            let data27 = data26[i4];
            const _errs57 = errors;
            if (data27 && typeof data27 == "object" && !Array.isArray(data27)) {
              if (data27.name === void 0) {
                const err45 = { instancePath: instancePath + "/config/" + i4, schemaPath: "#/allOf/3/then/properties/config/allOf/0/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                if (vErrors === null) {
                  vErrors = [err45];
                } else {
                  vErrors.push(err45);
                }
                errors++;
              }
              if (data27.name !== void 0) {
                if ("AUTH_BASE_URL" !== data27.name) {
                  const err46 = { instancePath: instancePath + "/config/" + i4 + "/name", schemaPath: "#/allOf/3/then/properties/config/allOf/0/contains/properties/name/const", keyword: "const", params: { allowedValue: "AUTH_BASE_URL" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err46];
                  } else {
                    vErrors.push(err46);
                  }
                  errors++;
                }
              }
            }
            var valid31 = _errs57 === errors;
            if (valid31) {
              break;
            }
          }
          if (!valid31) {
            const err47 = { instancePath: instancePath + "/config", schemaPath: "#/allOf/3/then/properties/config/allOf/0/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
            if (vErrors === null) {
              vErrors = [err47];
            } else {
              vErrors.push(err47);
            }
            errors++;
          } else {
            errors = _errs56;
            if (vErrors !== null) {
              if (_errs56) {
                vErrors.length = _errs56;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (Array.isArray(data26)) {
          const _errs60 = errors;
          const len5 = data26.length;
          for (let i5 = 0; i5 < len5; i5++) {
            let data29 = data26[i5];
            const _errs61 = errors;
            if (data29 && typeof data29 == "object" && !Array.isArray(data29)) {
              if (data29.name === void 0) {
                const err48 = { instancePath: instancePath + "/config/" + i5, schemaPath: "#/allOf/3/then/properties/config/allOf/1/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                if (vErrors === null) {
                  vErrors = [err48];
                } else {
                  vErrors.push(err48);
                }
                errors++;
              }
              if (data29.name !== void 0) {
                if ("AUTH_SECRET_FILE" !== data29.name) {
                  const err49 = { instancePath: instancePath + "/config/" + i5 + "/name", schemaPath: "#/allOf/3/then/properties/config/allOf/1/contains/properties/name/const", keyword: "const", params: { allowedValue: "AUTH_SECRET_FILE" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err49];
                  } else {
                    vErrors.push(err49);
                  }
                  errors++;
                }
              }
            }
            var valid33 = _errs61 === errors;
            if (valid33) {
              break;
            }
          }
          if (!valid33) {
            const err50 = { instancePath: instancePath + "/config", schemaPath: "#/allOf/3/then/properties/config/allOf/1/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
            if (vErrors === null) {
              vErrors = [err50];
            } else {
              vErrors.push(err50);
            }
            errors++;
          } else {
            errors = _errs60;
            if (vErrors !== null) {
              if (_errs60) {
                vErrors.length = _errs60;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (Array.isArray(data26)) {
          const _errs64 = errors;
          const len6 = data26.length;
          for (let i6 = 0; i6 < len6; i6++) {
            let data31 = data26[i6];
            const _errs65 = errors;
            if (data31 && typeof data31 == "object" && !Array.isArray(data31)) {
              if (data31.name === void 0) {
                const err51 = { instancePath: instancePath + "/config/" + i6, schemaPath: "#/allOf/3/then/properties/config/allOf/2/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                if (vErrors === null) {
                  vErrors = [err51];
                } else {
                  vErrors.push(err51);
                }
                errors++;
              }
              if (data31.name !== void 0) {
                if ("AUTH_DATABASE_URL" !== data31.name) {
                  const err52 = { instancePath: instancePath + "/config/" + i6 + "/name", schemaPath: "#/allOf/3/then/properties/config/allOf/2/contains/properties/name/const", keyword: "const", params: { allowedValue: "AUTH_DATABASE_URL" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err52];
                  } else {
                    vErrors.push(err52);
                  }
                  errors++;
                }
              }
            }
            var valid35 = _errs65 === errors;
            if (valid35) {
              break;
            }
          }
          if (!valid35) {
            const err53 = { instancePath: instancePath + "/config", schemaPath: "#/allOf/3/then/properties/config/allOf/2/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
            if (vErrors === null) {
              vErrors = [err53];
            } else {
              vErrors.push(err53);
            }
            errors++;
          } else {
            errors = _errs64;
            if (vErrors !== null) {
              if (_errs64) {
                vErrors.length = _errs64;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (Array.isArray(data26)) {
          const _errs68 = errors;
          const len7 = data26.length;
          for (let i7 = 0; i7 < len7; i7++) {
            let data33 = data26[i7];
            const _errs69 = errors;
            if (data33 && typeof data33 == "object" && !Array.isArray(data33)) {
              if (data33.name === void 0) {
                const err54 = { instancePath: instancePath + "/config/" + i7, schemaPath: "#/allOf/3/then/properties/config/allOf/3/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                if (vErrors === null) {
                  vErrors = [err54];
                } else {
                  vErrors.push(err54);
                }
                errors++;
              }
              if (data33.name !== void 0) {
                if ("STAFF_PROVIDER" !== data33.name) {
                  const err55 = { instancePath: instancePath + "/config/" + i7 + "/name", schemaPath: "#/allOf/3/then/properties/config/allOf/3/contains/properties/name/const", keyword: "const", params: { allowedValue: "STAFF_PROVIDER" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err55];
                  } else {
                    vErrors.push(err55);
                  }
                  errors++;
                }
              }
            }
            var valid37 = _errs69 === errors;
            if (valid37) {
              break;
            }
          }
          if (!valid37) {
            const err56 = { instancePath: instancePath + "/config", schemaPath: "#/allOf/3/then/properties/config/allOf/3/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
            if (vErrors === null) {
              vErrors = [err56];
            } else {
              vErrors.push(err56);
            }
            errors++;
          } else {
            errors = _errs68;
            if (vErrors !== null) {
              if (_errs68) {
                vErrors.length = _errs68;
              } else {
                vErrors = null;
              }
            }
          }
        }
      }
      if (data.postgres !== void 0) {
        let data35 = data.postgres;
        if (data35 && typeof data35 == "object" && !Array.isArray(data35)) {
          if (data35.sign_in === void 0) {
            const err57 = { instancePath: instancePath + "/postgres", schemaPath: "#/allOf/3/then/properties/postgres/required", keyword: "required", params: { missingProperty: "sign_in" }, message: "must have required property 'sign_in'" };
            if (vErrors === null) {
              vErrors = [err57];
            } else {
              vErrors.push(err57);
            }
            errors++;
          }
          if (data35.roles !== void 0) {
            let data36 = data35.roles;
            if (data36 && typeof data36 == "object" && !Array.isArray(data36)) {
              if (data36.auth === void 0) {
                const err58 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/allOf/3/then/properties/postgres/properties/roles/required", keyword: "required", params: { missingProperty: "auth" }, message: "must have required property 'auth'" };
                if (vErrors === null) {
                  vErrors = [err58];
                } else {
                  vErrors.push(err58);
                }
                errors++;
              }
            }
          }
        }
      }
    }
    var _valid3 = _errs35 === errors;
    valid16 = _valid3;
    if (valid16) {
      var props3 = {};
      props3.sign_in = true;
      props3.config = true;
      props3.postgres = true;
    }
  }
  if (!valid16) {
    const err59 = { instancePath, schemaPath: "#/allOf/3/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    if (vErrors === null) {
      vErrors = [err59];
    } else {
      vErrors.push(err59);
    }
    errors++;
  }
  if (props0 !== true && props3 !== void 0) {
    if (props3 === true) {
      props0 = true;
    } else {
      props0 = props0 || {};
      Object.assign(props0, props3);
    }
  }
  const _errs74 = errors;
  let valid40 = true;
  const _errs75 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing8;
    if (data.sign_in === void 0 && (missing8 = "sign_in")) {
      const err60 = {};
      if (vErrors === null) {
        vErrors = [err60];
      } else {
        vErrors.push(err60);
      }
      errors++;
    } else {
      if (data.sign_in !== void 0) {
        let data37 = data.sign_in;
        if (data37 && typeof data37 == "object" && !Array.isArray(data37)) {
          let missing9;
          if (data37.outsiders === void 0 && (missing9 = "outsiders")) {
            const err61 = {};
            if (vErrors === null) {
              vErrors = [err61];
            } else {
              vErrors.push(err61);
            }
            errors++;
          } else {
            if (data37.outsiders !== void 0) {
              if ("email-link" !== data37.outsiders) {
                const err62 = {};
                if (vErrors === null) {
                  vErrors = [err62];
                } else {
                  vErrors.push(err62);
                }
                errors++;
              }
            }
          }
        }
      }
    }
  }
  var _valid5 = _errs75 === errors;
  errors = _errs74;
  if (vErrors !== null) {
    if (_errs74) {
      vErrors.length = _errs74;
    } else {
      vErrors = null;
    }
  }
  if (_valid5) {
    const _errs78 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.sign_in !== void 0) {
        let data39 = data.sign_in;
        if (data39 && typeof data39 == "object" && !Array.isArray(data39)) {
          if (data39.email_link === void 0) {
            const err63 = { instancePath: instancePath + "/sign_in", schemaPath: "#/allOf/4/then/properties/sign_in/required", keyword: "required", params: { missingProperty: "email_link" }, message: "must have required property 'email_link'" };
            if (vErrors === null) {
              vErrors = [err63];
            } else {
              vErrors.push(err63);
            }
            errors++;
          }
          if (data39.configuration !== void 0) {
            let data40 = data39.configuration;
            if (data40 && typeof data40 == "object" && !Array.isArray(data40)) {
              if (data40.SMTP_HOST === void 0) {
                const err64 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/allOf/4/then/properties/sign_in/properties/configuration/required", keyword: "required", params: { missingProperty: "SMTP_HOST" }, message: "must have required property 'SMTP_HOST'" };
                if (vErrors === null) {
                  vErrors = [err64];
                } else {
                  vErrors.push(err64);
                }
                errors++;
              }
              if (data40.SMTP_PORT === void 0) {
                const err65 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/allOf/4/then/properties/sign_in/properties/configuration/required", keyword: "required", params: { missingProperty: "SMTP_PORT" }, message: "must have required property 'SMTP_PORT'" };
                if (vErrors === null) {
                  vErrors = [err65];
                } else {
                  vErrors.push(err65);
                }
                errors++;
              }
              if (data40.SMTP_FROM === void 0) {
                const err66 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/allOf/4/then/properties/sign_in/properties/configuration/required", keyword: "required", params: { missingProperty: "SMTP_FROM" }, message: "must have required property 'SMTP_FROM'" };
                if (vErrors === null) {
                  vErrors = [err66];
                } else {
                  vErrors.push(err66);
                }
                errors++;
              }
              if (data40.SMTP_USER === void 0) {
                const err67 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/allOf/4/then/properties/sign_in/properties/configuration/required", keyword: "required", params: { missingProperty: "SMTP_USER" }, message: "must have required property 'SMTP_USER'" };
                if (vErrors === null) {
                  vErrors = [err67];
                } else {
                  vErrors.push(err67);
                }
                errors++;
              }
              if (data40.SMTP_PASSWORD_FILE === void 0) {
                const err68 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/allOf/4/then/properties/sign_in/properties/configuration/required", keyword: "required", params: { missingProperty: "SMTP_PASSWORD_FILE" }, message: "must have required property 'SMTP_PASSWORD_FILE'" };
                if (vErrors === null) {
                  vErrors = [err68];
                } else {
                  vErrors.push(err68);
                }
                errors++;
              }
            }
          }
        }
      }
      if (data.config !== void 0) {
        let data41 = data.config;
        if (Array.isArray(data41)) {
          const _errs83 = errors;
          const len8 = data41.length;
          for (let i8 = 0; i8 < len8; i8++) {
            let data42 = data41[i8];
            const _errs84 = errors;
            if (data42 && typeof data42 == "object" && !Array.isArray(data42)) {
              if (data42.name === void 0) {
                const err69 = { instancePath: instancePath + "/config/" + i8, schemaPath: "#/allOf/4/then/properties/config/allOf/0/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                if (vErrors === null) {
                  vErrors = [err69];
                } else {
                  vErrors.push(err69);
                }
                errors++;
              }
              if (data42.name !== void 0) {
                if ("SMTP_HOST" !== data42.name) {
                  const err70 = { instancePath: instancePath + "/config/" + i8 + "/name", schemaPath: "#/allOf/4/then/properties/config/allOf/0/contains/properties/name/const", keyword: "const", params: { allowedValue: "SMTP_HOST" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err70];
                  } else {
                    vErrors.push(err70);
                  }
                  errors++;
                }
              }
            }
            var valid46 = _errs84 === errors;
            if (valid46) {
              break;
            }
          }
          if (!valid46) {
            const err71 = { instancePath: instancePath + "/config", schemaPath: "#/allOf/4/then/properties/config/allOf/0/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
            if (vErrors === null) {
              vErrors = [err71];
            } else {
              vErrors.push(err71);
            }
            errors++;
          } else {
            errors = _errs83;
            if (vErrors !== null) {
              if (_errs83) {
                vErrors.length = _errs83;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (Array.isArray(data41)) {
          const _errs87 = errors;
          const len9 = data41.length;
          for (let i9 = 0; i9 < len9; i9++) {
            let data44 = data41[i9];
            const _errs88 = errors;
            if (data44 && typeof data44 == "object" && !Array.isArray(data44)) {
              if (data44.name === void 0) {
                const err72 = { instancePath: instancePath + "/config/" + i9, schemaPath: "#/allOf/4/then/properties/config/allOf/1/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                if (vErrors === null) {
                  vErrors = [err72];
                } else {
                  vErrors.push(err72);
                }
                errors++;
              }
              if (data44.name !== void 0) {
                if ("SMTP_PORT" !== data44.name) {
                  const err73 = { instancePath: instancePath + "/config/" + i9 + "/name", schemaPath: "#/allOf/4/then/properties/config/allOf/1/contains/properties/name/const", keyword: "const", params: { allowedValue: "SMTP_PORT" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err73];
                  } else {
                    vErrors.push(err73);
                  }
                  errors++;
                }
              }
            }
            var valid48 = _errs88 === errors;
            if (valid48) {
              break;
            }
          }
          if (!valid48) {
            const err74 = { instancePath: instancePath + "/config", schemaPath: "#/allOf/4/then/properties/config/allOf/1/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
            if (vErrors === null) {
              vErrors = [err74];
            } else {
              vErrors.push(err74);
            }
            errors++;
          } else {
            errors = _errs87;
            if (vErrors !== null) {
              if (_errs87) {
                vErrors.length = _errs87;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (Array.isArray(data41)) {
          const _errs91 = errors;
          const len10 = data41.length;
          for (let i10 = 0; i10 < len10; i10++) {
            let data46 = data41[i10];
            const _errs92 = errors;
            if (data46 && typeof data46 == "object" && !Array.isArray(data46)) {
              if (data46.name === void 0) {
                const err75 = { instancePath: instancePath + "/config/" + i10, schemaPath: "#/allOf/4/then/properties/config/allOf/2/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                if (vErrors === null) {
                  vErrors = [err75];
                } else {
                  vErrors.push(err75);
                }
                errors++;
              }
              if (data46.name !== void 0) {
                if ("SMTP_FROM" !== data46.name) {
                  const err76 = { instancePath: instancePath + "/config/" + i10 + "/name", schemaPath: "#/allOf/4/then/properties/config/allOf/2/contains/properties/name/const", keyword: "const", params: { allowedValue: "SMTP_FROM" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err76];
                  } else {
                    vErrors.push(err76);
                  }
                  errors++;
                }
              }
            }
            var valid50 = _errs92 === errors;
            if (valid50) {
              break;
            }
          }
          if (!valid50) {
            const err77 = { instancePath: instancePath + "/config", schemaPath: "#/allOf/4/then/properties/config/allOf/2/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
            if (vErrors === null) {
              vErrors = [err77];
            } else {
              vErrors.push(err77);
            }
            errors++;
          } else {
            errors = _errs91;
            if (vErrors !== null) {
              if (_errs91) {
                vErrors.length = _errs91;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (Array.isArray(data41)) {
          const _errs95 = errors;
          const len11 = data41.length;
          for (let i11 = 0; i11 < len11; i11++) {
            let data48 = data41[i11];
            const _errs96 = errors;
            if (data48 && typeof data48 == "object" && !Array.isArray(data48)) {
              if (data48.name === void 0) {
                const err78 = { instancePath: instancePath + "/config/" + i11, schemaPath: "#/allOf/4/then/properties/config/allOf/3/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                if (vErrors === null) {
                  vErrors = [err78];
                } else {
                  vErrors.push(err78);
                }
                errors++;
              }
              if (data48.name !== void 0) {
                if ("SMTP_USER" !== data48.name) {
                  const err79 = { instancePath: instancePath + "/config/" + i11 + "/name", schemaPath: "#/allOf/4/then/properties/config/allOf/3/contains/properties/name/const", keyword: "const", params: { allowedValue: "SMTP_USER" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err79];
                  } else {
                    vErrors.push(err79);
                  }
                  errors++;
                }
              }
            }
            var valid52 = _errs96 === errors;
            if (valid52) {
              break;
            }
          }
          if (!valid52) {
            const err80 = { instancePath: instancePath + "/config", schemaPath: "#/allOf/4/then/properties/config/allOf/3/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
            if (vErrors === null) {
              vErrors = [err80];
            } else {
              vErrors.push(err80);
            }
            errors++;
          } else {
            errors = _errs95;
            if (vErrors !== null) {
              if (_errs95) {
                vErrors.length = _errs95;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (Array.isArray(data41)) {
          const _errs99 = errors;
          const len12 = data41.length;
          for (let i12 = 0; i12 < len12; i12++) {
            let data50 = data41[i12];
            const _errs100 = errors;
            if (data50 && typeof data50 == "object" && !Array.isArray(data50)) {
              if (data50.name === void 0) {
                const err81 = { instancePath: instancePath + "/config/" + i12, schemaPath: "#/allOf/4/then/properties/config/allOf/4/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                if (vErrors === null) {
                  vErrors = [err81];
                } else {
                  vErrors.push(err81);
                }
                errors++;
              }
              if (data50.name !== void 0) {
                if ("SMTP_PASSWORD_FILE" !== data50.name) {
                  const err82 = { instancePath: instancePath + "/config/" + i12 + "/name", schemaPath: "#/allOf/4/then/properties/config/allOf/4/contains/properties/name/const", keyword: "const", params: { allowedValue: "SMTP_PASSWORD_FILE" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err82];
                  } else {
                    vErrors.push(err82);
                  }
                  errors++;
                }
              }
            }
            var valid54 = _errs100 === errors;
            if (valid54) {
              break;
            }
          }
          if (!valid54) {
            const err83 = { instancePath: instancePath + "/config", schemaPath: "#/allOf/4/then/properties/config/allOf/4/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
            if (vErrors === null) {
              vErrors = [err83];
            } else {
              vErrors.push(err83);
            }
            errors++;
          } else {
            errors = _errs99;
            if (vErrors !== null) {
              if (_errs99) {
                vErrors.length = _errs99;
              } else {
                vErrors = null;
              }
            }
          }
        }
      }
    }
    var _valid5 = _errs78 === errors;
    valid40 = _valid5;
    if (valid40) {
      var props4 = {};
      props4.sign_in = true;
      props4.config = true;
    }
  }
  if (!valid40) {
    const err84 = { instancePath, schemaPath: "#/allOf/4/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    if (vErrors === null) {
      vErrors = [err84];
    } else {
      vErrors.push(err84);
    }
    errors++;
  }
  if (props0 !== true && props4 !== void 0) {
    if (props4 === true) {
      props0 = true;
    } else {
      props0 = props0 || {};
      Object.assign(props0, props4);
    }
  }
  const _errs103 = errors;
  let valid56 = true;
  const _errs104 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing10;
    if (data.sign_in === void 0 && (missing10 = "sign_in")) {
      const err85 = {};
      if (vErrors === null) {
        vErrors = [err85];
      } else {
        vErrors.push(err85);
      }
      errors++;
    } else {
      if (data.sign_in !== void 0) {
        let data52 = data.sign_in;
        if (data52 && typeof data52 == "object" && !Array.isArray(data52)) {
          let missing11;
          if (data52.staff === void 0 && (missing11 = "staff")) {
            const err86 = {};
            if (vErrors === null) {
              vErrors = [err86];
            } else {
              vErrors.push(err86);
            }
            errors++;
          } else {
            if (data52.staff !== void 0) {
              let data53 = data52.staff;
              if (!(data53 && typeof data53 == "object" && !Array.isArray(data53))) {
                const err87 = {};
                if (vErrors === null) {
                  vErrors = [err87];
                } else {
                  vErrors.push(err87);
                }
                errors++;
              }
            }
          }
        }
      }
    }
  }
  var _valid6 = _errs104 === errors;
  errors = _errs103;
  if (vErrors !== null) {
    if (_errs103) {
      vErrors.length = _errs103;
    } else {
      vErrors = null;
    }
  }
  if (_valid6) {
    const _errs108 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.sign_in !== void 0) {
        let data54 = data.sign_in;
        if (data54 && typeof data54 == "object" && !Array.isArray(data54)) {
          if (data54.configuration !== void 0) {
            let data55 = data54.configuration;
            if (data55 && typeof data55 == "object" && !Array.isArray(data55)) {
              if (data55.STAFF_ISSUER === void 0) {
                const err88 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/allOf/5/then/properties/sign_in/properties/configuration/required", keyword: "required", params: { missingProperty: "STAFF_ISSUER" }, message: "must have required property 'STAFF_ISSUER'" };
                if (vErrors === null) {
                  vErrors = [err88];
                } else {
                  vErrors.push(err88);
                }
                errors++;
              }
              if (data55.STAFF_CLIENT_ID === void 0) {
                const err89 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/allOf/5/then/properties/sign_in/properties/configuration/required", keyword: "required", params: { missingProperty: "STAFF_CLIENT_ID" }, message: "must have required property 'STAFF_CLIENT_ID'" };
                if (vErrors === null) {
                  vErrors = [err89];
                } else {
                  vErrors.push(err89);
                }
                errors++;
              }
              if (data55.STAFF_CLIENT_SECRET_FILE === void 0) {
                const err90 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/allOf/5/then/properties/sign_in/properties/configuration/required", keyword: "required", params: { missingProperty: "STAFF_CLIENT_SECRET_FILE" }, message: "must have required property 'STAFF_CLIENT_SECRET_FILE'" };
                if (vErrors === null) {
                  vErrors = [err90];
                } else {
                  vErrors.push(err90);
                }
                errors++;
              }
            }
          }
        }
      }
      if (data.config !== void 0) {
        let data56 = data.config;
        if (Array.isArray(data56)) {
          const _errs113 = errors;
          const len13 = data56.length;
          for (let i13 = 0; i13 < len13; i13++) {
            let data57 = data56[i13];
            const _errs114 = errors;
            if (data57 && typeof data57 == "object" && !Array.isArray(data57)) {
              if (data57.name === void 0) {
                const err91 = { instancePath: instancePath + "/config/" + i13, schemaPath: "#/allOf/5/then/properties/config/allOf/0/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                if (vErrors === null) {
                  vErrors = [err91];
                } else {
                  vErrors.push(err91);
                }
                errors++;
              }
              if (data57.name !== void 0) {
                if ("STAFF_ISSUER" !== data57.name) {
                  const err92 = { instancePath: instancePath + "/config/" + i13 + "/name", schemaPath: "#/allOf/5/then/properties/config/allOf/0/contains/properties/name/const", keyword: "const", params: { allowedValue: "STAFF_ISSUER" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err92];
                  } else {
                    vErrors.push(err92);
                  }
                  errors++;
                }
              }
            }
            var valid62 = _errs114 === errors;
            if (valid62) {
              break;
            }
          }
          if (!valid62) {
            const err93 = { instancePath: instancePath + "/config", schemaPath: "#/allOf/5/then/properties/config/allOf/0/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
            if (vErrors === null) {
              vErrors = [err93];
            } else {
              vErrors.push(err93);
            }
            errors++;
          } else {
            errors = _errs113;
            if (vErrors !== null) {
              if (_errs113) {
                vErrors.length = _errs113;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (Array.isArray(data56)) {
          const _errs117 = errors;
          const len14 = data56.length;
          for (let i14 = 0; i14 < len14; i14++) {
            let data59 = data56[i14];
            const _errs118 = errors;
            if (data59 && typeof data59 == "object" && !Array.isArray(data59)) {
              if (data59.name === void 0) {
                const err94 = { instancePath: instancePath + "/config/" + i14, schemaPath: "#/allOf/5/then/properties/config/allOf/1/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                if (vErrors === null) {
                  vErrors = [err94];
                } else {
                  vErrors.push(err94);
                }
                errors++;
              }
              if (data59.name !== void 0) {
                if ("STAFF_CLIENT_ID" !== data59.name) {
                  const err95 = { instancePath: instancePath + "/config/" + i14 + "/name", schemaPath: "#/allOf/5/then/properties/config/allOf/1/contains/properties/name/const", keyword: "const", params: { allowedValue: "STAFF_CLIENT_ID" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err95];
                  } else {
                    vErrors.push(err95);
                  }
                  errors++;
                }
              }
            }
            var valid64 = _errs118 === errors;
            if (valid64) {
              break;
            }
          }
          if (!valid64) {
            const err96 = { instancePath: instancePath + "/config", schemaPath: "#/allOf/5/then/properties/config/allOf/1/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
            if (vErrors === null) {
              vErrors = [err96];
            } else {
              vErrors.push(err96);
            }
            errors++;
          } else {
            errors = _errs117;
            if (vErrors !== null) {
              if (_errs117) {
                vErrors.length = _errs117;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (Array.isArray(data56)) {
          const _errs121 = errors;
          const len15 = data56.length;
          for (let i15 = 0; i15 < len15; i15++) {
            let data61 = data56[i15];
            const _errs122 = errors;
            if (data61 && typeof data61 == "object" && !Array.isArray(data61)) {
              if (data61.name === void 0) {
                const err97 = { instancePath: instancePath + "/config/" + i15, schemaPath: "#/allOf/5/then/properties/config/allOf/2/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                if (vErrors === null) {
                  vErrors = [err97];
                } else {
                  vErrors.push(err97);
                }
                errors++;
              }
              if (data61.name !== void 0) {
                if ("STAFF_CLIENT_SECRET_FILE" !== data61.name) {
                  const err98 = { instancePath: instancePath + "/config/" + i15 + "/name", schemaPath: "#/allOf/5/then/properties/config/allOf/2/contains/properties/name/const", keyword: "const", params: { allowedValue: "STAFF_CLIENT_SECRET_FILE" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err98];
                  } else {
                    vErrors.push(err98);
                  }
                  errors++;
                }
              }
            }
            var valid66 = _errs122 === errors;
            if (valid66) {
              break;
            }
          }
          if (!valid66) {
            const err99 = { instancePath: instancePath + "/config", schemaPath: "#/allOf/5/then/properties/config/allOf/2/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
            if (vErrors === null) {
              vErrors = [err99];
            } else {
              vErrors.push(err99);
            }
            errors++;
          } else {
            errors = _errs121;
            if (vErrors !== null) {
              if (_errs121) {
                vErrors.length = _errs121;
              } else {
                vErrors = null;
              }
            }
          }
        }
      }
    }
    var _valid6 = _errs108 === errors;
    valid56 = _valid6;
    if (valid56) {
      var props5 = {};
      props5.sign_in = true;
      props5.config = true;
    }
  }
  if (!valid56) {
    const err100 = { instancePath, schemaPath: "#/allOf/5/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    if (vErrors === null) {
      vErrors = [err100];
    } else {
      vErrors.push(err100);
    }
    errors++;
  }
  if (props0 !== true && props5 !== void 0) {
    if (props5 === true) {
      props0 = true;
    } else {
      props0 = props0 || {};
      Object.assign(props0, props5);
    }
  }
  const _errs125 = errors;
  let valid68 = true;
  const _errs126 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing12;
    if (data.sign_in === void 0 && (missing12 = "sign_in")) {
      const err101 = {};
      if (vErrors === null) {
        vErrors = [err101];
      } else {
        vErrors.push(err101);
      }
      errors++;
    } else {
      if (data.sign_in !== void 0) {
        let data63 = data.sign_in;
        if (data63 && typeof data63 == "object" && !Array.isArray(data63)) {
          let missing13;
          if (data63.staff === void 0 && (missing13 = "staff")) {
            const err102 = {};
            if (vErrors === null) {
              vErrors = [err102];
            } else {
              vErrors.push(err102);
            }
            errors++;
          } else {
            if (data63.staff !== void 0) {
              let data64 = data63.staff;
              const _errs128 = errors;
              if (errors === _errs128) {
                if (data64 && typeof data64 == "object" && !Array.isArray(data64)) {
                  let missing14;
                  if (data64.provider === void 0 && (missing14 = "provider")) {
                    const err103 = {};
                    if (vErrors === null) {
                      vErrors = [err103];
                    } else {
                      vErrors.push(err103);
                    }
                    errors++;
                  } else {
                    if (data64.provider !== void 0) {
                      if ("entra" !== data64.provider) {
                        const err104 = {};
                        if (vErrors === null) {
                          vErrors = [err104];
                        } else {
                          vErrors.push(err104);
                        }
                        errors++;
                      }
                    }
                  }
                } else {
                  const err105 = {};
                  if (vErrors === null) {
                    vErrors = [err105];
                  } else {
                    vErrors.push(err105);
                  }
                  errors++;
                }
              }
            }
          }
        }
      }
    }
  }
  var _valid7 = _errs126 === errors;
  errors = _errs125;
  if (vErrors !== null) {
    if (_errs125) {
      vErrors.length = _errs125;
    } else {
      vErrors = null;
    }
  }
  if (_valid7) {
    const _errs131 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.sign_in !== void 0) {
        let data66 = data.sign_in;
        if (data66 && typeof data66 == "object" && !Array.isArray(data66)) {
          if (data66.configuration !== void 0) {
            let data67 = data66.configuration;
            if (data67 && typeof data67 == "object" && !Array.isArray(data67)) {
              if (data67.MICROSOFT_TENANT_ID === void 0) {
                const err106 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/allOf/6/then/properties/sign_in/properties/configuration/required", keyword: "required", params: { missingProperty: "MICROSOFT_TENANT_ID" }, message: "must have required property 'MICROSOFT_TENANT_ID'" };
                if (vErrors === null) {
                  vErrors = [err106];
                } else {
                  vErrors.push(err106);
                }
                errors++;
              }
            }
          }
        }
      }
      if (data.config !== void 0) {
        let data68 = data.config;
        if (Array.isArray(data68)) {
          const _errs136 = errors;
          const len16 = data68.length;
          for (let i16 = 0; i16 < len16; i16++) {
            let data69 = data68[i16];
            const _errs137 = errors;
            if (data69 && typeof data69 == "object" && !Array.isArray(data69)) {
              if (data69.name === void 0) {
                const err107 = { instancePath: instancePath + "/config/" + i16, schemaPath: "#/allOf/6/then/properties/config/allOf/0/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                if (vErrors === null) {
                  vErrors = [err107];
                } else {
                  vErrors.push(err107);
                }
                errors++;
              }
              if (data69.name !== void 0) {
                if ("MICROSOFT_TENANT_ID" !== data69.name) {
                  const err108 = { instancePath: instancePath + "/config/" + i16 + "/name", schemaPath: "#/allOf/6/then/properties/config/allOf/0/contains/properties/name/const", keyword: "const", params: { allowedValue: "MICROSOFT_TENANT_ID" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err108];
                  } else {
                    vErrors.push(err108);
                  }
                  errors++;
                }
              }
            }
            var valid75 = _errs137 === errors;
            if (valid75) {
              break;
            }
          }
          if (!valid75) {
            const err109 = { instancePath: instancePath + "/config", schemaPath: "#/allOf/6/then/properties/config/allOf/0/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
            if (vErrors === null) {
              vErrors = [err109];
            } else {
              vErrors.push(err109);
            }
            errors++;
          } else {
            errors = _errs136;
            if (vErrors !== null) {
              if (_errs136) {
                vErrors.length = _errs136;
              } else {
                vErrors = null;
              }
            }
          }
        }
      }
    }
    var _valid7 = _errs131 === errors;
    valid68 = _valid7;
    if (valid68) {
      var props6 = {};
      props6.sign_in = true;
      props6.config = true;
    }
  }
  if (!valid68) {
    const err110 = { instancePath, schemaPath: "#/allOf/6/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    if (vErrors === null) {
      vErrors = [err110];
    } else {
      vErrors.push(err110);
    }
    errors++;
  }
  if (props0 !== true && props6 !== void 0) {
    if (props6 === true) {
      props0 = true;
    } else {
      props0 = props0 || {};
      Object.assign(props0, props6);
    }
  }
  const _errs140 = errors;
  let valid77 = true;
  const _errs141 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing15;
    if (data.sign_in === void 0 && (missing15 = "sign_in")) {
      const err111 = {};
      if (vErrors === null) {
        vErrors = [err111];
      } else {
        vErrors.push(err111);
      }
      errors++;
    } else {
      if (data.sign_in !== void 0) {
        let data71 = data.sign_in;
        if (data71 && typeof data71 == "object" && !Array.isArray(data71)) {
          let missing16;
          if (data71.staff === void 0 && (missing16 = "staff")) {
            const err112 = {};
            if (vErrors === null) {
              vErrors = [err112];
            } else {
              vErrors.push(err112);
            }
            errors++;
          } else {
            if (data71.staff !== void 0) {
              let data72 = data71.staff;
              const _errs143 = errors;
              if (errors === _errs143) {
                if (data72 && typeof data72 == "object" && !Array.isArray(data72)) {
                  let missing17;
                  if (data72.provider === void 0 && (missing17 = "provider")) {
                    const err113 = {};
                    if (vErrors === null) {
                      vErrors = [err113];
                    } else {
                      vErrors.push(err113);
                    }
                    errors++;
                  } else {
                    if (data72.provider !== void 0) {
                      if ("google" !== data72.provider) {
                        const err114 = {};
                        if (vErrors === null) {
                          vErrors = [err114];
                        } else {
                          vErrors.push(err114);
                        }
                        errors++;
                      }
                    }
                  }
                } else {
                  const err115 = {};
                  if (vErrors === null) {
                    vErrors = [err115];
                  } else {
                    vErrors.push(err115);
                  }
                  errors++;
                }
              }
            }
          }
        }
      }
    }
  }
  var _valid8 = _errs141 === errors;
  errors = _errs140;
  if (vErrors !== null) {
    if (_errs140) {
      vErrors.length = _errs140;
    } else {
      vErrors = null;
    }
  }
  if (_valid8) {
    const _errs146 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.sign_in !== void 0) {
        let data74 = data.sign_in;
        if (data74 && typeof data74 == "object" && !Array.isArray(data74)) {
          if (data74.configuration !== void 0) {
            let data75 = data74.configuration;
            if (data75 && typeof data75 == "object" && !Array.isArray(data75)) {
              if (data75.GOOGLE_WORKSPACE_DOMAIN === void 0) {
                const err116 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/allOf/7/then/properties/sign_in/properties/configuration/required", keyword: "required", params: { missingProperty: "GOOGLE_WORKSPACE_DOMAIN" }, message: "must have required property 'GOOGLE_WORKSPACE_DOMAIN'" };
                if (vErrors === null) {
                  vErrors = [err116];
                } else {
                  vErrors.push(err116);
                }
                errors++;
              }
            }
          }
        }
      }
      if (data.config !== void 0) {
        let data76 = data.config;
        if (Array.isArray(data76)) {
          const _errs151 = errors;
          const len17 = data76.length;
          for (let i17 = 0; i17 < len17; i17++) {
            let data77 = data76[i17];
            const _errs152 = errors;
            if (data77 && typeof data77 == "object" && !Array.isArray(data77)) {
              if (data77.name === void 0) {
                const err117 = { instancePath: instancePath + "/config/" + i17, schemaPath: "#/allOf/7/then/properties/config/allOf/0/contains/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                if (vErrors === null) {
                  vErrors = [err117];
                } else {
                  vErrors.push(err117);
                }
                errors++;
              }
              if (data77.name !== void 0) {
                if ("GOOGLE_WORKSPACE_DOMAIN" !== data77.name) {
                  const err118 = { instancePath: instancePath + "/config/" + i17 + "/name", schemaPath: "#/allOf/7/then/properties/config/allOf/0/contains/properties/name/const", keyword: "const", params: { allowedValue: "GOOGLE_WORKSPACE_DOMAIN" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err118];
                  } else {
                    vErrors.push(err118);
                  }
                  errors++;
                }
              }
            }
            var valid84 = _errs152 === errors;
            if (valid84) {
              break;
            }
          }
          if (!valid84) {
            const err119 = { instancePath: instancePath + "/config", schemaPath: "#/allOf/7/then/properties/config/allOf/0/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
            if (vErrors === null) {
              vErrors = [err119];
            } else {
              vErrors.push(err119);
            }
            errors++;
          } else {
            errors = _errs151;
            if (vErrors !== null) {
              if (_errs151) {
                vErrors.length = _errs151;
              } else {
                vErrors = null;
              }
            }
          }
        }
      }
    }
    var _valid8 = _errs146 === errors;
    valid77 = _valid8;
    if (valid77) {
      var props7 = {};
      props7.sign_in = true;
      props7.config = true;
    }
  }
  if (!valid77) {
    const err120 = { instancePath, schemaPath: "#/allOf/7/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    if (vErrors === null) {
      vErrors = [err120];
    } else {
      vErrors.push(err120);
    }
    errors++;
  }
  if (props0 !== true && props7 !== void 0) {
    if (props7 === true) {
      props0 = true;
    } else {
      props0 = props0 || {};
      Object.assign(props0, props7);
    }
  }
  const _errs155 = errors;
  let valid86 = true;
  const _errs156 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing18;
    if (data.outside_services === void 0 && (missing18 = "outside_services")) {
      const err121 = {};
      if (vErrors === null) {
        vErrors = [err121];
      } else {
        vErrors.push(err121);
      }
      errors++;
    } else {
      if (data.outside_services !== void 0) {
        let data79 = data.outside_services;
        if (Array.isArray(data79)) {
          const _errs158 = errors;
          const len18 = data79.length;
          for (let i18 = 0; i18 < len18; i18++) {
            let data80 = data79[i18];
            const _errs159 = errors;
            if (data80 && typeof data80 == "object" && !Array.isArray(data80)) {
              let missing19;
              if (data80.provides === void 0 && (missing19 = "provides")) {
                const err122 = {};
                if (vErrors === null) {
                  vErrors = [err122];
                } else {
                  vErrors.push(err122);
                }
                errors++;
              } else {
                if (data80.provides !== void 0) {
                  let data81 = data80.provides;
                  if (Array.isArray(data81)) {
                    const _errs161 = errors;
                    const len19 = data81.length;
                    for (let i19 = 0; i19 < len19; i19++) {
                      const _errs162 = errors;
                      if ("database" !== data81[i19]) {
                        const err123 = {};
                        if (vErrors === null) {
                          vErrors = [err123];
                        } else {
                          vErrors.push(err123);
                        }
                        errors++;
                      }
                      var valid90 = _errs162 === errors;
                      if (valid90) {
                        break;
                      }
                    }
                    if (!valid90) {
                      const err124 = {};
                      if (vErrors === null) {
                        vErrors = [err124];
                      } else {
                        vErrors.push(err124);
                      }
                      errors++;
                    } else {
                      errors = _errs161;
                      if (vErrors !== null) {
                        if (_errs161) {
                          vErrors.length = _errs161;
                        } else {
                          vErrors = null;
                        }
                      }
                    }
                  }
                }
              }
            }
            var valid88 = _errs159 === errors;
            if (valid88) {
              break;
            }
          }
          if (!valid88) {
            const err125 = {};
            if (vErrors === null) {
              vErrors = [err125];
            } else {
              vErrors.push(err125);
            }
            errors++;
          } else {
            errors = _errs158;
            if (vErrors !== null) {
              if (_errs158) {
                vErrors.length = _errs158;
              } else {
                vErrors = null;
              }
            }
          }
        }
      }
    }
  }
  var _valid9 = _errs156 === errors;
  errors = _errs155;
  if (vErrors !== null) {
    if (_errs155) {
      vErrors.length = _errs155;
    } else {
      vErrors = null;
    }
  }
  if (!_valid9) {
    const _errs163 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.postgres === void 0) {
        const err126 = { instancePath, schemaPath: "#/allOf/8/else/required", keyword: "required", params: { missingProperty: "postgres" }, message: "must have required property 'postgres'" };
        if (vErrors === null) {
          vErrors = [err126];
        } else {
          vErrors.push(err126);
        }
        errors++;
      }
      if (data.processes !== void 0) {
        let data83 = data.processes;
        if (data83 && typeof data83 == "object" && !Array.isArray(data83)) {
          if (data83.migrate === void 0) {
            const err127 = { instancePath: instancePath + "/processes", schemaPath: "#/allOf/8/else/properties/processes/required", keyword: "required", params: { missingProperty: "migrate" }, message: "must have required property 'migrate'" };
            if (vErrors === null) {
              vErrors = [err127];
            } else {
              vErrors.push(err127);
            }
            errors++;
          }
        }
      }
    }
    var _valid9 = _errs163 === errors;
    valid86 = _valid9;
    if (valid86) {
      var props8 = {};
      props8.processes = true;
      props8.outside_services = true;
    }
  }
  if (!valid86) {
    const err128 = { instancePath, schemaPath: "#/allOf/8/if", keyword: "if", params: { failingKeyword: "else" }, message: 'must match "else" schema' };
    if (vErrors === null) {
      vErrors = [err128];
    } else {
      vErrors.push(err128);
    }
    errors++;
  }
  if (props0 !== true && props8 !== void 0) {
    if (props8 === true) {
      props0 = true;
    } else {
      props0 = props0 || {};
      Object.assign(props0, props8);
    }
  }
  const _errs166 = errors;
  let valid92 = true;
  const _errs167 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing20;
    if (data.outside_services === void 0 && (missing20 = "outside_services")) {
      const err129 = {};
      if (vErrors === null) {
        vErrors = [err129];
      } else {
        vErrors.push(err129);
      }
      errors++;
    } else {
      if (data.outside_services !== void 0) {
        let data84 = data.outside_services;
        if (Array.isArray(data84)) {
          const _errs169 = errors;
          const len20 = data84.length;
          for (let i20 = 0; i20 < len20; i20++) {
            let data85 = data84[i20];
            const _errs170 = errors;
            if (data85 && typeof data85 == "object" && !Array.isArray(data85)) {
              let missing21;
              if (data85.provides === void 0 && (missing21 = "provides")) {
                const err130 = {};
                if (vErrors === null) {
                  vErrors = [err130];
                } else {
                  vErrors.push(err130);
                }
                errors++;
              } else {
                if (data85.provides !== void 0) {
                  let data86 = data85.provides;
                  if (Array.isArray(data86)) {
                    const _errs172 = errors;
                    const len21 = data86.length;
                    for (let i21 = 0; i21 < len21; i21++) {
                      const _errs173 = errors;
                      if ("sign_in" !== data86[i21]) {
                        const err131 = {};
                        if (vErrors === null) {
                          vErrors = [err131];
                        } else {
                          vErrors.push(err131);
                        }
                        errors++;
                      }
                      var valid96 = _errs173 === errors;
                      if (valid96) {
                        break;
                      }
                    }
                    if (!valid96) {
                      const err132 = {};
                      if (vErrors === null) {
                        vErrors = [err132];
                      } else {
                        vErrors.push(err132);
                      }
                      errors++;
                    } else {
                      errors = _errs172;
                      if (vErrors !== null) {
                        if (_errs172) {
                          vErrors.length = _errs172;
                        } else {
                          vErrors = null;
                        }
                      }
                    }
                  }
                }
              }
            }
            var valid94 = _errs170 === errors;
            if (valid94) {
              break;
            }
          }
          if (!valid94) {
            const err133 = {};
            if (vErrors === null) {
              vErrors = [err133];
            } else {
              vErrors.push(err133);
            }
            errors++;
          } else {
            errors = _errs169;
            if (vErrors !== null) {
              if (_errs169) {
                vErrors.length = _errs169;
              } else {
                vErrors = null;
              }
            }
          }
        }
      }
    }
  }
  var _valid10 = _errs167 === errors;
  errors = _errs166;
  if (vErrors !== null) {
    if (_errs166) {
      vErrors.length = _errs166;
    } else {
      vErrors = null;
    }
  }
  let ifClause0;
  if (_valid10) {
    const _errs174 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.sign_in !== void 0) {
        const err134 = { instancePath: instancePath + "/sign_in", schemaPath: "#/allOf/9/then/properties/sign_in/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
        if (vErrors === null) {
          vErrors = [err134];
        } else {
          vErrors.push(err134);
        }
        errors++;
      }
    }
    var _valid10 = _errs174 === errors;
    valid92 = _valid10;
    if (valid92) {
      var props9 = {};
      props9.sign_in = true;
      props9.outside_services = true;
    }
    ifClause0 = "then";
  } else {
    const _errs175 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.sign_in === void 0) {
        const err135 = { instancePath, schemaPath: "#/allOf/9/else/required", keyword: "required", params: { missingProperty: "sign_in" }, message: "must have required property 'sign_in'" };
        if (vErrors === null) {
          vErrors = [err135];
        } else {
          vErrors.push(err135);
        }
        errors++;
      }
    }
    var _valid10 = _errs175 === errors;
    valid92 = _valid10;
    ifClause0 = "else";
  }
  if (!valid92) {
    const err136 = { instancePath, schemaPath: "#/allOf/9/if", keyword: "if", params: { failingKeyword: ifClause0 }, message: 'must match "' + ifClause0 + '" schema' };
    if (vErrors === null) {
      vErrors = [err136];
    } else {
      vErrors.push(err136);
    }
    errors++;
  }
  if (props0 !== true && props9 !== void 0) {
    if (props9 === true) {
      props0 = true;
    } else {
      props0 = props0 || {};
      Object.assign(props0, props9);
    }
  }
  const _errs177 = errors;
  let valid98 = true;
  const _errs178 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing22;
    if (data.outside_services === void 0 && (missing22 = "outside_services")) {
      const err137 = {};
      if (vErrors === null) {
        vErrors = [err137];
      } else {
        vErrors.push(err137);
      }
      errors++;
    } else {
      if (data.outside_services !== void 0) {
        let data89 = data.outside_services;
        if (Array.isArray(data89)) {
          const _errs180 = errors;
          const len22 = data89.length;
          for (let i22 = 0; i22 < len22; i22++) {
            let data90 = data89[i22];
            const _errs181 = errors;
            if (data90 && typeof data90 == "object" && !Array.isArray(data90)) {
              let missing23;
              if (data90.provides === void 0 && (missing23 = "provides")) {
                const err138 = {};
                if (vErrors === null) {
                  vErrors = [err138];
                } else {
                  vErrors.push(err138);
                }
                errors++;
              } else {
                if (data90.provides !== void 0) {
                  let data91 = data90.provides;
                  if (Array.isArray(data91)) {
                    const _errs183 = errors;
                    const len23 = data91.length;
                    for (let i23 = 0; i23 < len23; i23++) {
                      const _errs184 = errors;
                      if ("files" !== data91[i23]) {
                        const err139 = {};
                        if (vErrors === null) {
                          vErrors = [err139];
                        } else {
                          vErrors.push(err139);
                        }
                        errors++;
                      }
                      var valid102 = _errs184 === errors;
                      if (valid102) {
                        break;
                      }
                    }
                    if (!valid102) {
                      const err140 = {};
                      if (vErrors === null) {
                        vErrors = [err140];
                      } else {
                        vErrors.push(err140);
                      }
                      errors++;
                    } else {
                      errors = _errs183;
                      if (vErrors !== null) {
                        if (_errs183) {
                          vErrors.length = _errs183;
                        } else {
                          vErrors = null;
                        }
                      }
                    }
                  }
                }
              }
            }
            var valid100 = _errs181 === errors;
            if (valid100) {
              break;
            }
          }
          if (!valid100) {
            const err141 = {};
            if (vErrors === null) {
              vErrors = [err141];
            } else {
              vErrors.push(err141);
            }
            errors++;
          } else {
            errors = _errs180;
            if (vErrors !== null) {
              if (_errs180) {
                vErrors.length = _errs180;
              } else {
                vErrors = null;
              }
            }
          }
        }
      }
    }
  }
  var _valid11 = _errs178 === errors;
  errors = _errs177;
  if (vErrors !== null) {
    if (_errs177) {
      vErrors.length = _errs177;
    } else {
      vErrors = null;
    }
  }
  if (_valid11) {
    const _errs185 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.files !== void 0) {
        const err142 = { instancePath: instancePath + "/files", schemaPath: "#/allOf/10/then/properties/files/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
        if (vErrors === null) {
          vErrors = [err142];
        } else {
          vErrors.push(err142);
        }
        errors++;
      }
    }
    var _valid11 = _errs185 === errors;
    valid98 = _valid11;
    if (valid98) {
      var props10 = {};
      props10.files = true;
      props10.outside_services = true;
    }
  }
  if (!valid98) {
    const err143 = { instancePath, schemaPath: "#/allOf/10/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    if (vErrors === null) {
      vErrors = [err143];
    } else {
      vErrors.push(err143);
    }
    errors++;
  }
  if (props0 !== true && props10 !== void 0) {
    if (props10 === true) {
      props0 = true;
    } else {
      props0 = props0 || {};
      Object.assign(props0, props10);
    }
  }
  const _errs187 = errors;
  let valid104 = true;
  const _errs188 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing24;
    if (data.outside_services === void 0 && (missing24 = "outside_services")) {
      const err144 = {};
      if (vErrors === null) {
        vErrors = [err144];
      } else {
        vErrors.push(err144);
      }
      errors++;
    } else {
      if (data.outside_services !== void 0) {
        let data94 = data.outside_services;
        if (Array.isArray(data94)) {
          const _errs190 = errors;
          const len24 = data94.length;
          for (let i24 = 0; i24 < len24; i24++) {
            let data95 = data94[i24];
            const _errs191 = errors;
            if (data95 && typeof data95 == "object" && !Array.isArray(data95)) {
              let missing25;
              if (data95.provides === void 0 && (missing25 = "provides")) {
                const err145 = {};
                if (vErrors === null) {
                  vErrors = [err145];
                } else {
                  vErrors.push(err145);
                }
                errors++;
              } else {
                if (data95.provides !== void 0) {
                  let data96 = data95.provides;
                  if (Array.isArray(data96)) {
                    const _errs193 = errors;
                    const len25 = data96.length;
                    for (let i25 = 0; i25 < len25; i25++) {
                      const _errs194 = errors;
                      if ("jobs" !== data96[i25]) {
                        const err146 = {};
                        if (vErrors === null) {
                          vErrors = [err146];
                        } else {
                          vErrors.push(err146);
                        }
                        errors++;
                      }
                      var valid108 = _errs194 === errors;
                      if (valid108) {
                        break;
                      }
                    }
                    if (!valid108) {
                      const err147 = {};
                      if (vErrors === null) {
                        vErrors = [err147];
                      } else {
                        vErrors.push(err147);
                      }
                      errors++;
                    } else {
                      errors = _errs193;
                      if (vErrors !== null) {
                        if (_errs193) {
                          vErrors.length = _errs193;
                        } else {
                          vErrors = null;
                        }
                      }
                    }
                  }
                }
              }
            }
            var valid106 = _errs191 === errors;
            if (valid106) {
              break;
            }
          }
          if (!valid106) {
            const err148 = {};
            if (vErrors === null) {
              vErrors = [err148];
            } else {
              vErrors.push(err148);
            }
            errors++;
          } else {
            errors = _errs190;
            if (vErrors !== null) {
              if (_errs190) {
                vErrors.length = _errs190;
              } else {
                vErrors = null;
              }
            }
          }
        }
      }
    }
  }
  var _valid12 = _errs188 === errors;
  errors = _errs187;
  if (vErrors !== null) {
    if (_errs187) {
      vErrors.length = _errs187;
    } else {
      vErrors = null;
    }
  }
  if (_valid12) {
    const _errs195 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.jobs !== void 0) {
        const err149 = { instancePath: instancePath + "/jobs", schemaPath: "#/allOf/11/then/properties/jobs/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
        if (vErrors === null) {
          vErrors = [err149];
        } else {
          vErrors.push(err149);
        }
        errors++;
      }
    }
    var _valid12 = _errs195 === errors;
    valid104 = _valid12;
    if (valid104) {
      var props11 = {};
      props11.jobs = true;
      props11.outside_services = true;
    }
  }
  if (!valid104) {
    const err150 = { instancePath, schemaPath: "#/allOf/11/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    if (vErrors === null) {
      vErrors = [err150];
    } else {
      vErrors.push(err150);
    }
    errors++;
  }
  if (props0 !== true && props11 !== void 0) {
    if (props11 === true) {
      props0 = true;
    } else {
      props0 = props0 || {};
      Object.assign(props0, props11);
    }
  }
  if (data && typeof data == "object" && !Array.isArray(data)) {
    if (data.schema_version === void 0) {
      const err151 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "schema_version" }, message: "must have required property 'schema_version'" };
      if (vErrors === null) {
        vErrors = [err151];
      } else {
        vErrors.push(err151);
      }
      errors++;
    }
    if (data.tool === void 0) {
      const err152 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "tool" }, message: "must have required property 'tool'" };
      if (vErrors === null) {
        vErrors = [err152];
      } else {
        vErrors.push(err152);
      }
      errors++;
    }
    if (data.image === void 0) {
      const err153 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "image" }, message: "must have required property 'image'" };
      if (vErrors === null) {
        vErrors = [err153];
      } else {
        vErrors.push(err153);
      }
      errors++;
    }
    if (data.processes === void 0) {
      const err154 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "processes" }, message: "must have required property 'processes'" };
      if (vErrors === null) {
        vErrors = [err154];
      } else {
        vErrors.push(err154);
      }
      errors++;
    }
    if (data.health === void 0) {
      const err155 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "health" }, message: "must have required property 'health'" };
      if (vErrors === null) {
        vErrors = [err155];
      } else {
        vErrors.push(err155);
      }
      errors++;
    }
    if (data.config === void 0) {
      const err156 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "config" }, message: "must have required property 'config'" };
      if (vErrors === null) {
        vErrors = [err156];
      } else {
        vErrors.push(err156);
      }
      errors++;
    }
    if (data.access === void 0) {
      const err157 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "access" }, message: "must have required property 'access'" };
      if (vErrors === null) {
        vErrors = [err157];
      } else {
        vErrors.push(err157);
      }
      errors++;
    }
    if (data.residency === void 0) {
      const err158 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "residency" }, message: "must have required property 'residency'" };
      if (vErrors === null) {
        vErrors = [err158];
      } else {
        vErrors.push(err158);
      }
      errors++;
    }
    if (data.data_risk === void 0) {
      const err159 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "data_risk" }, message: "must have required property 'data_risk'" };
      if (vErrors === null) {
        vErrors = [err159];
      } else {
        vErrors.push(err159);
      }
      errors++;
    }
    if (data.recovery === void 0) {
      const err160 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "recovery" }, message: "must have required property 'recovery'" };
      if (vErrors === null) {
        vErrors = [err160];
      } else {
        vErrors.push(err160);
      }
      errors++;
    }
    if (data.limits === void 0) {
      const err161 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "limits" }, message: "must have required property 'limits'" };
      if (vErrors === null) {
        vErrors = [err161];
      } else {
        vErrors.push(err161);
      }
      errors++;
    }
    if (data.previews === void 0) {
      const err162 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "previews" }, message: "must have required property 'previews'" };
      if (vErrors === null) {
        vErrors = [err162];
      } else {
        vErrors.push(err162);
      }
      errors++;
    }
    for (const key0 in data) {
      const _errs196 = errors;
      if (typeof key0 !== "string") {
        const err163 = { instancePath, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key0 };
        if (vErrors === null) {
          vErrors = [err163];
        } else {
          vErrors.push(err163);
        }
        errors++;
      }
      const _errs199 = errors;
      const _errs200 = errors;
      if (typeof key0 === "string") {
        if (!pattern4.test(key0)) {
          const err164 = {};
          if (vErrors === null) {
            vErrors = [err164];
          } else {
            vErrors.push(err164);
          }
          errors++;
        }
      }
      var valid112 = _errs200 === errors;
      if (valid112) {
        const err165 = { instancePath, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key0 };
        if (vErrors === null) {
          vErrors = [err165];
        } else {
          vErrors.push(err165);
        }
        errors++;
      } else {
        errors = _errs199;
        if (vErrors !== null) {
          if (_errs199) {
            vErrors.length = _errs199;
          } else {
            vErrors = null;
          }
        }
      }
      if (typeof key0 === "string") {
        if (!pattern5.test(key0)) {
          const err166 = { instancePath, schemaPath: "#/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key0 };
          if (vErrors === null) {
            vErrors = [err166];
          } else {
            vErrors.push(err166);
          }
          errors++;
        }
      }
      var valid110 = _errs196 === errors;
      if (!valid110) {
        const err167 = { instancePath, schemaPath: "#/propertyNames", keyword: "propertyNames", params: { propertyName: key0 }, message: "property name must be valid" };
        if (vErrors === null) {
          vErrors = [err167];
        } else {
          vErrors.push(err167);
        }
        errors++;
      }
    }
    for (const key1 in data) {
      if (!(func1.call(schema31.properties, key1) || pattern6.test(key1))) {
        if (!validate21(data[key1], { instancePath: instancePath + "/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data, parentDataProperty: key1, rootData, dynamicAnchors })) {
          vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
          errors = vErrors.length;
        }
      }
    }
    if (data.schema_version !== void 0) {
      let data100 = data.schema_version;
      if (typeof data100 !== "string") {
        const err168 = { instancePath: instancePath + "/schema_version", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        if (vErrors === null) {
          vErrors = [err168];
        } else {
          vErrors.push(err168);
        }
        errors++;
      }
      const _errs208 = errors;
      const _errs209 = errors;
      if (typeof data100 === "string") {
        if (!pattern4.test(data100)) {
          const err169 = {};
          if (vErrors === null) {
            vErrors = [err169];
          } else {
            vErrors.push(err169);
          }
          errors++;
        }
      }
      var valid117 = _errs209 === errors;
      if (valid117) {
        const err170 = { instancePath: instancePath + "/schema_version", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
        if (vErrors === null) {
          vErrors = [err170];
        } else {
          vErrors.push(err170);
        }
        errors++;
      } else {
        errors = _errs208;
        if (vErrors !== null) {
          if (_errs208) {
            vErrors.length = _errs208;
          } else {
            vErrors = null;
          }
        }
      }
      if (typeof data100 === "string") {
        if (!pattern12.test(data100)) {
          const err171 = { instancePath: instancePath + "/schema_version", schemaPath: "#/properties/schema_version/pattern", keyword: "pattern", params: { pattern: "^1\\.(0|[1-9][0-9]*)$" }, message: 'must match pattern "^1\\.(0|[1-9][0-9]*)$"' };
          if (vErrors === null) {
            vErrors = [err171];
          } else {
            vErrors.push(err171);
          }
          errors++;
        }
      } else {
        const err172 = { instancePath: instancePath + "/schema_version", schemaPath: "#/properties/schema_version/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        if (vErrors === null) {
          vErrors = [err172];
        } else {
          vErrors.push(err172);
        }
        errors++;
      }
    }
    if (data.tool !== void 0) {
      let data101 = data.tool;
      if (data101 && typeof data101 == "object" && !Array.isArray(data101)) {
        if (data101.name === void 0) {
          const err173 = { instancePath: instancePath + "/tool", schemaPath: "#/properties/tool/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
          if (vErrors === null) {
            vErrors = [err173];
          } else {
            vErrors.push(err173);
          }
          errors++;
        }
        if (data101.owner === void 0) {
          const err174 = { instancePath: instancePath + "/tool", schemaPath: "#/properties/tool/required", keyword: "required", params: { missingProperty: "owner" }, message: "must have required property 'owner'" };
          if (vErrors === null) {
            vErrors = [err174];
          } else {
            vErrors.push(err174);
          }
          errors++;
        }
        for (const key2 in data101) {
          const _errs212 = errors;
          if (typeof key2 !== "string") {
            const err175 = { instancePath: instancePath + "/tool", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key2 };
            if (vErrors === null) {
              vErrors = [err175];
            } else {
              vErrors.push(err175);
            }
            errors++;
          }
          const _errs215 = errors;
          const _errs216 = errors;
          if (typeof key2 === "string") {
            if (!pattern4.test(key2)) {
              const err176 = {};
              if (vErrors === null) {
                vErrors = [err176];
              } else {
                vErrors.push(err176);
              }
              errors++;
            }
          }
          var valid120 = _errs216 === errors;
          if (valid120) {
            const err177 = { instancePath: instancePath + "/tool", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key2 };
            if (vErrors === null) {
              vErrors = [err177];
            } else {
              vErrors.push(err177);
            }
            errors++;
          } else {
            errors = _errs215;
            if (vErrors !== null) {
              if (_errs215) {
                vErrors.length = _errs215;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key2 === "string") {
            if (!pattern5.test(key2)) {
              const err178 = { instancePath: instancePath + "/tool", schemaPath: "#/properties/tool/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key2 };
              if (vErrors === null) {
                vErrors = [err178];
              } else {
                vErrors.push(err178);
              }
              errors++;
            }
          }
          var valid118 = _errs212 === errors;
          if (!valid118) {
            const err179 = { instancePath: instancePath + "/tool", schemaPath: "#/properties/tool/propertyNames", keyword: "propertyNames", params: { propertyName: key2 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err179];
            } else {
              vErrors.push(err179);
            }
            errors++;
          }
        }
        for (const key3 in data101) {
          if (!(key3 === "name" || key3 === "owner" || key3 === "successor" || pattern15.test(key3))) {
            if (!validate21(data101[key3], { instancePath: instancePath + "/tool/" + key3.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data101, parentDataProperty: key3, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data101.name !== void 0) {
          let data103 = data101.name;
          if (typeof data103 !== "string") {
            const err180 = { instancePath: instancePath + "/tool/name", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err180];
            } else {
              vErrors.push(err180);
            }
            errors++;
          }
          const _errs224 = errors;
          const _errs225 = errors;
          if (typeof data103 === "string") {
            if (!pattern4.test(data103)) {
              const err181 = {};
              if (vErrors === null) {
                vErrors = [err181];
              } else {
                vErrors.push(err181);
              }
              errors++;
            }
          }
          var valid125 = _errs225 === errors;
          if (valid125) {
            const err182 = { instancePath: instancePath + "/tool/name", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err182];
            } else {
              vErrors.push(err182);
            }
            errors++;
          } else {
            errors = _errs224;
            if (vErrors !== null) {
              if (_errs224) {
                vErrors.length = _errs224;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data103 === "string") {
            if (func2(data103) < 1) {
              const err183 = { instancePath: instancePath + "/tool/name", schemaPath: "#/properties/tool/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err183];
              } else {
                vErrors.push(err183);
              }
              errors++;
            }
            if (!pattern17.test(data103)) {
              const err184 = { instancePath: instancePath + "/tool/name", schemaPath: "#/properties/tool/properties/name/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$" }, message: 'must match pattern "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$"' };
              if (vErrors === null) {
                vErrors = [err184];
              } else {
                vErrors.push(err184);
              }
              errors++;
            }
          } else {
            const err185 = { instancePath: instancePath + "/tool/name", schemaPath: "#/properties/tool/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err185];
            } else {
              vErrors.push(err185);
            }
            errors++;
          }
        }
        if (data101.owner !== void 0) {
          let data104 = data101.owner;
          if (typeof data104 !== "string") {
            const err186 = { instancePath: instancePath + "/tool/owner", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err186];
            } else {
              vErrors.push(err186);
            }
            errors++;
          }
          const _errs231 = errors;
          const _errs232 = errors;
          if (typeof data104 === "string") {
            if (!pattern4.test(data104)) {
              const err187 = {};
              if (vErrors === null) {
                vErrors = [err187];
              } else {
                vErrors.push(err187);
              }
              errors++;
            }
          }
          var valid128 = _errs232 === errors;
          if (valid128) {
            const err188 = { instancePath: instancePath + "/tool/owner", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err188];
            } else {
              vErrors.push(err188);
            }
            errors++;
          } else {
            errors = _errs231;
            if (vErrors !== null) {
              if (_errs231) {
                vErrors.length = _errs231;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data104 === "string") {
            if (func2(data104) < 1) {
              const err189 = { instancePath: instancePath + "/tool/owner", schemaPath: "#/properties/tool/properties/owner/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err189];
              } else {
                vErrors.push(err189);
              }
              errors++;
            }
          } else {
            const err190 = { instancePath: instancePath + "/tool/owner", schemaPath: "#/properties/tool/properties/owner/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err190];
            } else {
              vErrors.push(err190);
            }
            errors++;
          }
        }
        if (data101.successor !== void 0) {
          let data105 = data101.successor;
          if (typeof data105 !== "string") {
            const err191 = { instancePath: instancePath + "/tool/successor", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err191];
            } else {
              vErrors.push(err191);
            }
            errors++;
          }
          const _errs238 = errors;
          const _errs239 = errors;
          if (typeof data105 === "string") {
            if (!pattern4.test(data105)) {
              const err192 = {};
              if (vErrors === null) {
                vErrors = [err192];
              } else {
                vErrors.push(err192);
              }
              errors++;
            }
          }
          var valid131 = _errs239 === errors;
          if (valid131) {
            const err193 = { instancePath: instancePath + "/tool/successor", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err193];
            } else {
              vErrors.push(err193);
            }
            errors++;
          } else {
            errors = _errs238;
            if (vErrors !== null) {
              if (_errs238) {
                vErrors.length = _errs238;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data105 === "string") {
            if (func2(data105) < 1) {
              const err194 = { instancePath: instancePath + "/tool/successor", schemaPath: "#/properties/tool/properties/successor/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err194];
              } else {
                vErrors.push(err194);
              }
              errors++;
            }
          } else {
            const err195 = { instancePath: instancePath + "/tool/successor", schemaPath: "#/properties/tool/properties/successor/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err195];
            } else {
              vErrors.push(err195);
            }
            errors++;
          }
        }
        for (const key4 in data101) {
          if (pattern15.test(key4)) {
            const err196 = { instancePath: instancePath + "/tool/" + key4.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/tool/patternProperties/%5E(%3F!(%3F%3Aname%7Cowner%7Csuccessor)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err196];
            } else {
              vErrors.push(err196);
            }
            errors++;
          }
        }
      } else {
        const err197 = { instancePath: instancePath + "/tool", schemaPath: "#/properties/tool/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err197];
        } else {
          vErrors.push(err197);
        }
        errors++;
      }
    }
    if (data.image !== void 0) {
      let data107 = data.image;
      if (data107 && typeof data107 == "object" && !Array.isArray(data107)) {
        if (data107.dockerfile === void 0) {
          const err198 = { instancePath: instancePath + "/image", schemaPath: "#/properties/image/required", keyword: "required", params: { missingProperty: "dockerfile" }, message: "must have required property 'dockerfile'" };
          if (vErrors === null) {
            vErrors = [err198];
          } else {
            vErrors.push(err198);
          }
          errors++;
        }
        for (const key5 in data107) {
          const _errs242 = errors;
          if (typeof key5 !== "string") {
            const err199 = { instancePath: instancePath + "/image", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key5 };
            if (vErrors === null) {
              vErrors = [err199];
            } else {
              vErrors.push(err199);
            }
            errors++;
          }
          const _errs245 = errors;
          const _errs246 = errors;
          if (typeof key5 === "string") {
            if (!pattern4.test(key5)) {
              const err200 = {};
              if (vErrors === null) {
                vErrors = [err200];
              } else {
                vErrors.push(err200);
              }
              errors++;
            }
          }
          var valid135 = _errs246 === errors;
          if (valid135) {
            const err201 = { instancePath: instancePath + "/image", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key5 };
            if (vErrors === null) {
              vErrors = [err201];
            } else {
              vErrors.push(err201);
            }
            errors++;
          } else {
            errors = _errs245;
            if (vErrors !== null) {
              if (_errs245) {
                vErrors.length = _errs245;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key5 === "string") {
            if (!pattern5.test(key5)) {
              const err202 = { instancePath: instancePath + "/image", schemaPath: "#/properties/image/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key5 };
              if (vErrors === null) {
                vErrors = [err202];
              } else {
                vErrors.push(err202);
              }
              errors++;
            }
          }
          var valid133 = _errs242 === errors;
          if (!valid133) {
            const err203 = { instancePath: instancePath + "/image", schemaPath: "#/properties/image/propertyNames", keyword: "propertyNames", params: { propertyName: key5 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err203];
            } else {
              vErrors.push(err203);
            }
            errors++;
          }
        }
        for (const key6 in data107) {
          if (!(key6 === "dockerfile" || pattern23.test(key6))) {
            if (!validate21(data107[key6], { instancePath: instancePath + "/image/" + key6.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data107, parentDataProperty: key6, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data107.dockerfile !== void 0) {
          if (!validate25(data107.dockerfile, { instancePath: instancePath + "/image/dockerfile", parentData: data107, parentDataProperty: "dockerfile", rootData, dynamicAnchors })) {
            vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
            errors = vErrors.length;
          }
        }
        for (const key7 in data107) {
          if (pattern23.test(key7)) {
            const err204 = { instancePath: instancePath + "/image/" + key7.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/image/patternProperties/%5E(%3F!(%3F%3Adockerfile)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err204];
            } else {
              vErrors.push(err204);
            }
            errors++;
          }
        }
      } else {
        const err205 = { instancePath: instancePath + "/image", schemaPath: "#/properties/image/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err205];
        } else {
          vErrors.push(err205);
        }
        errors++;
      }
    }
    if (data.processes !== void 0) {
      let data111 = data.processes;
      if (data111 && typeof data111 == "object" && !Array.isArray(data111)) {
        if (data111.web === void 0) {
          const err206 = { instancePath: instancePath + "/processes", schemaPath: "#/properties/processes/required", keyword: "required", params: { missingProperty: "web" }, message: "must have required property 'web'" };
          if (vErrors === null) {
            vErrors = [err206];
          } else {
            vErrors.push(err206);
          }
          errors++;
        }
        for (const key8 in data111) {
          const _errs252 = errors;
          if (typeof key8 !== "string") {
            const err207 = { instancePath: instancePath + "/processes", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key8 };
            if (vErrors === null) {
              vErrors = [err207];
            } else {
              vErrors.push(err207);
            }
            errors++;
          }
          const _errs255 = errors;
          const _errs256 = errors;
          if (typeof key8 === "string") {
            if (!pattern4.test(key8)) {
              const err208 = {};
              if (vErrors === null) {
                vErrors = [err208];
              } else {
                vErrors.push(err208);
              }
              errors++;
            }
          }
          var valid141 = _errs256 === errors;
          if (valid141) {
            const err209 = { instancePath: instancePath + "/processes", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key8 };
            if (vErrors === null) {
              vErrors = [err209];
            } else {
              vErrors.push(err209);
            }
            errors++;
          } else {
            errors = _errs255;
            if (vErrors !== null) {
              if (_errs255) {
                vErrors.length = _errs255;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key8 === "string") {
            if (!pattern5.test(key8)) {
              const err210 = { instancePath: instancePath + "/processes", schemaPath: "#/properties/processes/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key8 };
              if (vErrors === null) {
                vErrors = [err210];
              } else {
                vErrors.push(err210);
              }
              errors++;
            }
          }
          var valid139 = _errs252 === errors;
          if (!valid139) {
            const err211 = { instancePath: instancePath + "/processes", schemaPath: "#/properties/processes/propertyNames", keyword: "propertyNames", params: { propertyName: key8 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err211];
            } else {
              vErrors.push(err211);
            }
            errors++;
          }
        }
        for (const key9 in data111) {
          if (!(key9 === "web" || key9 === "worker" || key9 === "migrate" || pattern29.test(key9))) {
            if (!validate21(data111[key9], { instancePath: instancePath + "/processes/" + key9.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data111, parentDataProperty: key9, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data111.web !== void 0) {
          let data113 = data111.web;
          if (data113 && typeof data113 == "object" && !Array.isArray(data113)) {
            if (data113.command === void 0) {
              const err212 = { instancePath: instancePath + "/processes/web", schemaPath: "#/properties/processes/properties/web/required", keyword: "required", params: { missingProperty: "command" }, message: "must have required property 'command'" };
              if (vErrors === null) {
                vErrors = [err212];
              } else {
                vErrors.push(err212);
              }
              errors++;
            }
            if (data113.port === void 0) {
              const err213 = { instancePath: instancePath + "/processes/web", schemaPath: "#/properties/processes/properties/web/required", keyword: "required", params: { missingProperty: "port" }, message: "must have required property 'port'" };
              if (vErrors === null) {
                vErrors = [err213];
              } else {
                vErrors.push(err213);
              }
              errors++;
            }
            for (const key10 in data113) {
              const _errs261 = errors;
              if (typeof key10 !== "string") {
                const err214 = { instancePath: instancePath + "/processes/web", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key10 };
                if (vErrors === null) {
                  vErrors = [err214];
                } else {
                  vErrors.push(err214);
                }
                errors++;
              }
              const _errs264 = errors;
              const _errs265 = errors;
              if (typeof key10 === "string") {
                if (!pattern4.test(key10)) {
                  const err215 = {};
                  if (vErrors === null) {
                    vErrors = [err215];
                  } else {
                    vErrors.push(err215);
                  }
                  errors++;
                }
              }
              var valid146 = _errs265 === errors;
              if (valid146) {
                const err216 = { instancePath: instancePath + "/processes/web", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key10 };
                if (vErrors === null) {
                  vErrors = [err216];
                } else {
                  vErrors.push(err216);
                }
                errors++;
              } else {
                errors = _errs264;
                if (vErrors !== null) {
                  if (_errs264) {
                    vErrors.length = _errs264;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key10 === "string") {
                if (!pattern5.test(key10)) {
                  const err217 = { instancePath: instancePath + "/processes/web", schemaPath: "#/properties/processes/properties/web/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key10 };
                  if (vErrors === null) {
                    vErrors = [err217];
                  } else {
                    vErrors.push(err217);
                  }
                  errors++;
                }
              }
              var valid144 = _errs261 === errors;
              if (!valid144) {
                const err218 = { instancePath: instancePath + "/processes/web", schemaPath: "#/properties/processes/properties/web/propertyNames", keyword: "propertyNames", params: { propertyName: key10 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err218];
                } else {
                  vErrors.push(err218);
                }
                errors++;
              }
            }
            for (const key11 in data113) {
              if (!(key11 === "command" || key11 === "port" || pattern32.test(key11))) {
                if (!validate21(data113[key11], { instancePath: instancePath + "/processes/web/" + key11.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data113, parentDataProperty: key11, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data113.command !== void 0) {
              let data115 = data113.command;
              if (typeof data115 !== "string") {
                const err219 = { instancePath: instancePath + "/processes/web/command", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err219];
                } else {
                  vErrors.push(err219);
                }
                errors++;
              }
              const _errs273 = errors;
              const _errs274 = errors;
              if (typeof data115 === "string") {
                if (!pattern4.test(data115)) {
                  const err220 = {};
                  if (vErrors === null) {
                    vErrors = [err220];
                  } else {
                    vErrors.push(err220);
                  }
                  errors++;
                }
              }
              var valid151 = _errs274 === errors;
              if (valid151) {
                const err221 = { instancePath: instancePath + "/processes/web/command", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err221];
                } else {
                  vErrors.push(err221);
                }
                errors++;
              } else {
                errors = _errs273;
                if (vErrors !== null) {
                  if (_errs273) {
                    vErrors.length = _errs273;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data115 === "string") {
                if (func2(data115) < 1) {
                  const err222 = { instancePath: instancePath + "/processes/web/command", schemaPath: "#/properties/processes/properties/web/properties/command/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err222];
                  } else {
                    vErrors.push(err222);
                  }
                  errors++;
                }
              } else {
                const err223 = { instancePath: instancePath + "/processes/web/command", schemaPath: "#/properties/processes/properties/web/properties/command/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err223];
                } else {
                  vErrors.push(err223);
                }
                errors++;
              }
            }
            if (data113.port !== void 0) {
              let data116 = data113.port;
              if (!(typeof data116 == "number" && (!(data116 % 1) && !isNaN(data116)) && isFinite(data116))) {
                const err224 = { instancePath: instancePath + "/processes/web/port", schemaPath: "#/properties/processes/properties/web/properties/port/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                if (vErrors === null) {
                  vErrors = [err224];
                } else {
                  vErrors.push(err224);
                }
                errors++;
              }
              if (typeof data116 == "number" && isFinite(data116)) {
                if (data116 > 65535 || isNaN(data116)) {
                  const err225 = { instancePath: instancePath + "/processes/web/port", schemaPath: "#/properties/processes/properties/web/properties/port/maximum", keyword: "maximum", params: { comparison: "<=", limit: 65535 }, message: "must be <= 65535" };
                  if (vErrors === null) {
                    vErrors = [err225];
                  } else {
                    vErrors.push(err225);
                  }
                  errors++;
                }
                if (data116 < 1 || isNaN(data116)) {
                  const err226 = { instancePath: instancePath + "/processes/web/port", schemaPath: "#/properties/processes/properties/web/properties/port/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                  if (vErrors === null) {
                    vErrors = [err226];
                  } else {
                    vErrors.push(err226);
                  }
                  errors++;
                }
              }
            }
            for (const key12 in data113) {
              if (pattern32.test(key12)) {
                const err227 = { instancePath: instancePath + "/processes/web/" + key12.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/processes/properties/web/patternProperties/%5E(%3F!(%3F%3Acommand%7Cport)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err227];
                } else {
                  vErrors.push(err227);
                }
                errors++;
              }
            }
          } else {
            const err228 = { instancePath: instancePath + "/processes/web", schemaPath: "#/properties/processes/properties/web/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err228];
            } else {
              vErrors.push(err228);
            }
            errors++;
          }
        }
        if (data111.worker !== void 0) {
          let data118 = data111.worker;
          const _errs278 = errors;
          let valid153 = false;
          const _errs279 = errors;
          if (data118 && typeof data118 == "object" && !Array.isArray(data118)) {
            if (data118.command === void 0) {
              const err229 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/properties/processes/properties/worker/anyOf/0/required", keyword: "required", params: { missingProperty: "command" }, message: "must have required property 'command'" };
              if (vErrors === null) {
                vErrors = [err229];
              } else {
                vErrors.push(err229);
              }
              errors++;
            }
            for (const key13 in data118) {
              const _errs281 = errors;
              if (typeof key13 !== "string") {
                const err230 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key13 };
                if (vErrors === null) {
                  vErrors = [err230];
                } else {
                  vErrors.push(err230);
                }
                errors++;
              }
              const _errs284 = errors;
              const _errs285 = errors;
              if (typeof key13 === "string") {
                if (!pattern4.test(key13)) {
                  const err231 = {};
                  if (vErrors === null) {
                    vErrors = [err231];
                  } else {
                    vErrors.push(err231);
                  }
                  errors++;
                }
              }
              var valid156 = _errs285 === errors;
              if (valid156) {
                const err232 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key13 };
                if (vErrors === null) {
                  vErrors = [err232];
                } else {
                  vErrors.push(err232);
                }
                errors++;
              } else {
                errors = _errs284;
                if (vErrors !== null) {
                  if (_errs284) {
                    vErrors.length = _errs284;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key13 === "string") {
                if (!pattern5.test(key13)) {
                  const err233 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/properties/processes/properties/worker/anyOf/0/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key13 };
                  if (vErrors === null) {
                    vErrors = [err233];
                  } else {
                    vErrors.push(err233);
                  }
                  errors++;
                }
              }
              var valid154 = _errs281 === errors;
              if (!valid154) {
                const err234 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/properties/processes/properties/worker/anyOf/0/propertyNames", keyword: "propertyNames", params: { propertyName: key13 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err234];
                } else {
                  vErrors.push(err234);
                }
                errors++;
              }
            }
            for (const key14 in data118) {
              if (!(key14 === "command" || pattern37.test(key14))) {
                if (!validate21(data118[key14], { instancePath: instancePath + "/processes/worker/" + key14.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data118, parentDataProperty: key14, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data118.command !== void 0) {
              let data120 = data118.command;
              if (typeof data120 !== "string") {
                const err235 = { instancePath: instancePath + "/processes/worker/command", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err235];
                } else {
                  vErrors.push(err235);
                }
                errors++;
              }
              const _errs293 = errors;
              const _errs294 = errors;
              if (typeof data120 === "string") {
                if (!pattern4.test(data120)) {
                  const err236 = {};
                  if (vErrors === null) {
                    vErrors = [err236];
                  } else {
                    vErrors.push(err236);
                  }
                  errors++;
                }
              }
              var valid161 = _errs294 === errors;
              if (valid161) {
                const err237 = { instancePath: instancePath + "/processes/worker/command", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err237];
                } else {
                  vErrors.push(err237);
                }
                errors++;
              } else {
                errors = _errs293;
                if (vErrors !== null) {
                  if (_errs293) {
                    vErrors.length = _errs293;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data120 === "string") {
                if (func2(data120) < 1) {
                  const err238 = { instancePath: instancePath + "/processes/worker/command", schemaPath: "#/properties/processes/properties/worker/anyOf/0/properties/command/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err238];
                  } else {
                    vErrors.push(err238);
                  }
                  errors++;
                }
              } else {
                const err239 = { instancePath: instancePath + "/processes/worker/command", schemaPath: "#/properties/processes/properties/worker/anyOf/0/properties/command/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err239];
                } else {
                  vErrors.push(err239);
                }
                errors++;
              }
            }
            for (const key15 in data118) {
              if (pattern37.test(key15)) {
                const err240 = { instancePath: instancePath + "/processes/worker/" + key15.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/processes/properties/worker/anyOf/0/patternProperties/%5E(%3F!(%3F%3Acommand)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err240];
                } else {
                  vErrors.push(err240);
                }
                errors++;
              }
            }
          } else {
            const err241 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/properties/processes/properties/worker/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err241];
            } else {
              vErrors.push(err241);
            }
            errors++;
          }
          var _valid13 = _errs279 === errors;
          valid153 = valid153 || _valid13;
          const _errs295 = errors;
          if (data118 !== null) {
            const err242 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/properties/processes/properties/worker/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            if (vErrors === null) {
              vErrors = [err242];
            } else {
              vErrors.push(err242);
            }
            errors++;
          }
          var _valid13 = _errs295 === errors;
          valid153 = valid153 || _valid13;
          if (!valid153) {
            const err243 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/properties/processes/properties/worker/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            if (vErrors === null) {
              vErrors = [err243];
            } else {
              vErrors.push(err243);
            }
            errors++;
          } else {
            errors = _errs278;
            if (vErrors !== null) {
              if (_errs278) {
                vErrors.length = _errs278;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (data111.migrate !== void 0) {
          let data122 = data111.migrate;
          if (data122 && typeof data122 == "object" && !Array.isArray(data122)) {
            if (data122.command === void 0) {
              const err244 = { instancePath: instancePath + "/processes/migrate", schemaPath: "#/properties/processes/properties/migrate/required", keyword: "required", params: { missingProperty: "command" }, message: "must have required property 'command'" };
              if (vErrors === null) {
                vErrors = [err244];
              } else {
                vErrors.push(err244);
              }
              errors++;
            }
            if (data122.when === void 0) {
              const err245 = { instancePath: instancePath + "/processes/migrate", schemaPath: "#/properties/processes/properties/migrate/required", keyword: "required", params: { missingProperty: "when" }, message: "must have required property 'when'" };
              if (vErrors === null) {
                vErrors = [err245];
              } else {
                vErrors.push(err245);
              }
              errors++;
            }
            for (const key16 in data122) {
              const _errs299 = errors;
              if (typeof key16 !== "string") {
                const err246 = { instancePath: instancePath + "/processes/migrate", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key16 };
                if (vErrors === null) {
                  vErrors = [err246];
                } else {
                  vErrors.push(err246);
                }
                errors++;
              }
              const _errs302 = errors;
              const _errs303 = errors;
              if (typeof key16 === "string") {
                if (!pattern4.test(key16)) {
                  const err247 = {};
                  if (vErrors === null) {
                    vErrors = [err247];
                  } else {
                    vErrors.push(err247);
                  }
                  errors++;
                }
              }
              var valid165 = _errs303 === errors;
              if (valid165) {
                const err248 = { instancePath: instancePath + "/processes/migrate", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key16 };
                if (vErrors === null) {
                  vErrors = [err248];
                } else {
                  vErrors.push(err248);
                }
                errors++;
              } else {
                errors = _errs302;
                if (vErrors !== null) {
                  if (_errs302) {
                    vErrors.length = _errs302;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key16 === "string") {
                if (!pattern5.test(key16)) {
                  const err249 = { instancePath: instancePath + "/processes/migrate", schemaPath: "#/properties/processes/properties/migrate/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key16 };
                  if (vErrors === null) {
                    vErrors = [err249];
                  } else {
                    vErrors.push(err249);
                  }
                  errors++;
                }
              }
              var valid163 = _errs299 === errors;
              if (!valid163) {
                const err250 = { instancePath: instancePath + "/processes/migrate", schemaPath: "#/properties/processes/properties/migrate/propertyNames", keyword: "propertyNames", params: { propertyName: key16 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err250];
                } else {
                  vErrors.push(err250);
                }
                errors++;
              }
            }
            for (const key17 in data122) {
              if (!(key17 === "command" || key17 === "when" || pattern42.test(key17))) {
                if (!validate21(data122[key17], { instancePath: instancePath + "/processes/migrate/" + key17.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data122, parentDataProperty: key17, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data122.command !== void 0) {
              let data124 = data122.command;
              if (typeof data124 !== "string") {
                const err251 = { instancePath: instancePath + "/processes/migrate/command", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err251];
                } else {
                  vErrors.push(err251);
                }
                errors++;
              }
              const _errs311 = errors;
              const _errs312 = errors;
              if (typeof data124 === "string") {
                if (!pattern4.test(data124)) {
                  const err252 = {};
                  if (vErrors === null) {
                    vErrors = [err252];
                  } else {
                    vErrors.push(err252);
                  }
                  errors++;
                }
              }
              var valid170 = _errs312 === errors;
              if (valid170) {
                const err253 = { instancePath: instancePath + "/processes/migrate/command", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err253];
                } else {
                  vErrors.push(err253);
                }
                errors++;
              } else {
                errors = _errs311;
                if (vErrors !== null) {
                  if (_errs311) {
                    vErrors.length = _errs311;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data124 === "string") {
                if (func2(data124) < 1) {
                  const err254 = { instancePath: instancePath + "/processes/migrate/command", schemaPath: "#/properties/processes/properties/migrate/properties/command/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err254];
                  } else {
                    vErrors.push(err254);
                  }
                  errors++;
                }
              } else {
                const err255 = { instancePath: instancePath + "/processes/migrate/command", schemaPath: "#/properties/processes/properties/migrate/properties/command/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err255];
                } else {
                  vErrors.push(err255);
                }
                errors++;
              }
            }
            if (data122.when !== void 0) {
              if ("before-release" !== data122.when) {
                const err256 = { instancePath: instancePath + "/processes/migrate/when", schemaPath: "#/properties/processes/properties/migrate/properties/when/const", keyword: "const", params: { allowedValue: "before-release" }, message: "must be equal to constant" };
                if (vErrors === null) {
                  vErrors = [err256];
                } else {
                  vErrors.push(err256);
                }
                errors++;
              }
            }
            for (const key18 in data122) {
              if (pattern42.test(key18)) {
                const err257 = { instancePath: instancePath + "/processes/migrate/" + key18.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/processes/properties/migrate/patternProperties/%5E(%3F!(%3F%3Acommand%7Cwhen)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err257];
                } else {
                  vErrors.push(err257);
                }
                errors++;
              }
            }
          } else {
            const err258 = { instancePath: instancePath + "/processes/migrate", schemaPath: "#/properties/processes/properties/migrate/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err258];
            } else {
              vErrors.push(err258);
            }
            errors++;
          }
        }
        for (const key19 in data111) {
          if (pattern29.test(key19)) {
            const err259 = { instancePath: instancePath + "/processes/" + key19.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/processes/patternProperties/%5E(%3F!(%3F%3Aweb%7Cworker%7Cmigrate)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err259];
            } else {
              vErrors.push(err259);
            }
            errors++;
          }
        }
      } else {
        const err260 = { instancePath: instancePath + "/processes", schemaPath: "#/properties/processes/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err260];
        } else {
          vErrors.push(err260);
        }
        errors++;
      }
    }
    if (data.health !== void 0) {
      let data128 = data.health;
      if (data128 && typeof data128 == "object" && !Array.isArray(data128)) {
        if (data128.path === void 0) {
          const err261 = { instancePath: instancePath + "/health", schemaPath: "#/properties/health/required", keyword: "required", params: { missingProperty: "path" }, message: "must have required property 'path'" };
          if (vErrors === null) {
            vErrors = [err261];
          } else {
            vErrors.push(err261);
          }
          errors++;
        }
        if (data128.checks === void 0) {
          const err262 = { instancePath: instancePath + "/health", schemaPath: "#/properties/health/required", keyword: "required", params: { missingProperty: "checks" }, message: "must have required property 'checks'" };
          if (vErrors === null) {
            vErrors = [err262];
          } else {
            vErrors.push(err262);
          }
          errors++;
        }
        if (data128.commit_env === void 0) {
          const err263 = { instancePath: instancePath + "/health", schemaPath: "#/properties/health/required", keyword: "required", params: { missingProperty: "commit_env" }, message: "must have required property 'commit_env'" };
          if (vErrors === null) {
            vErrors = [err263];
          } else {
            vErrors.push(err263);
          }
          errors++;
        }
        for (const key20 in data128) {
          const _errs316 = errors;
          if (typeof key20 !== "string") {
            const err264 = { instancePath: instancePath + "/health", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key20 };
            if (vErrors === null) {
              vErrors = [err264];
            } else {
              vErrors.push(err264);
            }
            errors++;
          }
          const _errs319 = errors;
          const _errs320 = errors;
          if (typeof key20 === "string") {
            if (!pattern4.test(key20)) {
              const err265 = {};
              if (vErrors === null) {
                vErrors = [err265];
              } else {
                vErrors.push(err265);
              }
              errors++;
            }
          }
          var valid175 = _errs320 === errors;
          if (valid175) {
            const err266 = { instancePath: instancePath + "/health", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key20 };
            if (vErrors === null) {
              vErrors = [err266];
            } else {
              vErrors.push(err266);
            }
            errors++;
          } else {
            errors = _errs319;
            if (vErrors !== null) {
              if (_errs319) {
                vErrors.length = _errs319;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key20 === "string") {
            if (!pattern5.test(key20)) {
              const err267 = { instancePath: instancePath + "/health", schemaPath: "#/properties/health/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key20 };
              if (vErrors === null) {
                vErrors = [err267];
              } else {
                vErrors.push(err267);
              }
              errors++;
            }
          }
          var valid173 = _errs316 === errors;
          if (!valid173) {
            const err268 = { instancePath: instancePath + "/health", schemaPath: "#/properties/health/propertyNames", keyword: "propertyNames", params: { propertyName: key20 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err268];
            } else {
              vErrors.push(err268);
            }
            errors++;
          }
        }
        for (const key21 in data128) {
          if (!(key21 === "path" || key21 === "checks" || key21 === "commit_env" || pattern48.test(key21))) {
            if (!validate21(data128[key21], { instancePath: instancePath + "/health/" + key21.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data128, parentDataProperty: key21, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data128.path !== void 0) {
          let data130 = data128.path;
          if (typeof data130 !== "string") {
            const err269 = { instancePath: instancePath + "/health/path", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err269];
            } else {
              vErrors.push(err269);
            }
            errors++;
          }
          const _errs328 = errors;
          const _errs329 = errors;
          if (typeof data130 === "string") {
            if (!pattern4.test(data130)) {
              const err270 = {};
              if (vErrors === null) {
                vErrors = [err270];
              } else {
                vErrors.push(err270);
              }
              errors++;
            }
          }
          var valid180 = _errs329 === errors;
          if (valid180) {
            const err271 = { instancePath: instancePath + "/health/path", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err271];
            } else {
              vErrors.push(err271);
            }
            errors++;
          } else {
            errors = _errs328;
            if (vErrors !== null) {
              if (_errs328) {
                vErrors.length = _errs328;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data130 === "string") {
            if (func2(data130) < 1) {
              const err272 = { instancePath: instancePath + "/health/path", schemaPath: "#/properties/health/properties/path/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err272];
              } else {
                vErrors.push(err272);
              }
              errors++;
            }
            if (!pattern50.test(data130)) {
              const err273 = { instancePath: instancePath + "/health/path", schemaPath: "#/properties/health/properties/path/pattern", keyword: "pattern", params: { pattern: "^/[^\\s?#]*$" }, message: 'must match pattern "^/[^\\s?#]*$"' };
              if (vErrors === null) {
                vErrors = [err273];
              } else {
                vErrors.push(err273);
              }
              errors++;
            }
          } else {
            const err274 = { instancePath: instancePath + "/health/path", schemaPath: "#/properties/health/properties/path/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err274];
            } else {
              vErrors.push(err274);
            }
            errors++;
          }
        }
        if (data128.checks !== void 0) {
          let data131 = data128.checks;
          if (Array.isArray(data131)) {
            if (data131.length < 1) {
              const err275 = { instancePath: instancePath + "/health/checks", schemaPath: "#/properties/health/properties/checks/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
              if (vErrors === null) {
                vErrors = [err275];
              } else {
                vErrors.push(err275);
              }
              errors++;
            }
            const len26 = data131.length;
            for (let i26 = 0; i26 < len26; i26++) {
              let data132 = data131[i26];
              if (typeof data132 !== "string") {
                const err276 = { instancePath: instancePath + "/health/checks/" + i26, schemaPath: "#/properties/health/properties/checks/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err276];
                } else {
                  vErrors.push(err276);
                }
                errors++;
              }
              if (!(data132 === "database" || data132 === "worker")) {
                const err277 = { instancePath: instancePath + "/health/checks/" + i26, schemaPath: "#/properties/health/properties/checks/items/enum", keyword: "enum", params: { allowedValues: schema31.properties.health.properties.checks.items.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err277];
                } else {
                  vErrors.push(err277);
                }
                errors++;
              }
              if (typeof data132 !== "string") {
                const err278 = { instancePath: instancePath + "/health/checks/" + i26, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err278];
                } else {
                  vErrors.push(err278);
                }
                errors++;
              }
              const _errs337 = errors;
              const _errs338 = errors;
              if (typeof data132 === "string") {
                if (!pattern4.test(data132)) {
                  const err279 = {};
                  if (vErrors === null) {
                    vErrors = [err279];
                  } else {
                    vErrors.push(err279);
                  }
                  errors++;
                }
              }
              var valid185 = _errs338 === errors;
              if (valid185) {
                const err280 = { instancePath: instancePath + "/health/checks/" + i26, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err280];
                } else {
                  vErrors.push(err280);
                }
                errors++;
              } else {
                errors = _errs337;
                if (vErrors !== null) {
                  if (_errs337) {
                    vErrors.length = _errs337;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
            const _errs339 = errors;
            const len27 = data131.length;
            for (let i27 = 0; i27 < len27; i27++) {
              const _errs340 = errors;
              if ("database" !== data131[i27]) {
                const err281 = { instancePath: instancePath + "/health/checks/" + i27, schemaPath: "#/properties/health/properties/checks/contains/const", keyword: "const", params: { allowedValue: "database" }, message: "must be equal to constant" };
                if (vErrors === null) {
                  vErrors = [err281];
                } else {
                  vErrors.push(err281);
                }
                errors++;
              }
              var valid186 = _errs340 === errors;
              if (valid186) {
                break;
              }
            }
            if (!valid186) {
              const err282 = { instancePath: instancePath + "/health/checks", schemaPath: "#/properties/health/properties/checks/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
              if (vErrors === null) {
                vErrors = [err282];
              } else {
                vErrors.push(err282);
              }
              errors++;
            } else {
              errors = _errs339;
              if (vErrors !== null) {
                if (_errs339) {
                  vErrors.length = _errs339;
                } else {
                  vErrors = null;
                }
              }
            }
            let i28 = data131.length;
            let j0;
            if (i28 > 1) {
              const indices0 = {};
              for (; i28--; ) {
                let item0 = data131[i28];
                if (typeof item0 !== "string") {
                  continue;
                }
                if (typeof indices0[item0] == "number") {
                  j0 = indices0[item0];
                  const err283 = { instancePath: instancePath + "/health/checks", schemaPath: "#/properties/health/properties/checks/uniqueItems", keyword: "uniqueItems", params: { i: i28, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i28 + " are identical)" };
                  if (vErrors === null) {
                    vErrors = [err283];
                  } else {
                    vErrors.push(err283);
                  }
                  errors++;
                  break;
                }
                indices0[item0] = i28;
              }
            }
          } else {
            const err284 = { instancePath: instancePath + "/health/checks", schemaPath: "#/properties/health/properties/checks/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            if (vErrors === null) {
              vErrors = [err284];
            } else {
              vErrors.push(err284);
            }
            errors++;
          }
        }
        if (data128.commit_env !== void 0) {
          let data134 = data128.commit_env;
          if (typeof data134 !== "string") {
            const err285 = { instancePath: instancePath + "/health/commit_env", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err285];
            } else {
              vErrors.push(err285);
            }
            errors++;
          }
          const _errs346 = errors;
          const _errs347 = errors;
          if (typeof data134 === "string") {
            if (!pattern4.test(data134)) {
              const err286 = {};
              if (vErrors === null) {
                vErrors = [err286];
              } else {
                vErrors.push(err286);
              }
              errors++;
            }
          }
          var valid190 = _errs347 === errors;
          if (valid190) {
            const err287 = { instancePath: instancePath + "/health/commit_env", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err287];
            } else {
              vErrors.push(err287);
            }
            errors++;
          } else {
            errors = _errs346;
            if (vErrors !== null) {
              if (_errs346) {
                vErrors.length = _errs346;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data134 === "string") {
            if (func2(data134) < 1) {
              const err288 = { instancePath: instancePath + "/health/commit_env", schemaPath: "#/properties/health/properties/commit_env/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err288];
              } else {
                vErrors.push(err288);
              }
              errors++;
            }
            if (!pattern53.test(data134)) {
              const err289 = { instancePath: instancePath + "/health/commit_env", schemaPath: "#/properties/health/properties/commit_env/pattern", keyword: "pattern", params: { pattern: "^[A-Z][A-Z0-9_]*$" }, message: 'must match pattern "^[A-Z][A-Z0-9_]*$"' };
              if (vErrors === null) {
                vErrors = [err289];
              } else {
                vErrors.push(err289);
              }
              errors++;
            }
          } else {
            const err290 = { instancePath: instancePath + "/health/commit_env", schemaPath: "#/properties/health/properties/commit_env/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err290];
            } else {
              vErrors.push(err290);
            }
            errors++;
          }
        }
        for (const key22 in data128) {
          if (pattern48.test(key22)) {
            const err291 = { instancePath: instancePath + "/health/" + key22.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/health/patternProperties/%5E(%3F!(%3F%3Apath%7Cchecks%7Ccommit_env)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err291];
            } else {
              vErrors.push(err291);
            }
            errors++;
          }
        }
      } else {
        const err292 = { instancePath: instancePath + "/health", schemaPath: "#/properties/health/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err292];
        } else {
          vErrors.push(err292);
        }
        errors++;
      }
    }
    if (data.config !== void 0) {
      let data136 = data.config;
      if (Array.isArray(data136)) {
        const len28 = data136.length;
        for (let i29 = 0; i29 < len28; i29++) {
          let data137 = data136[i29];
          const _errs353 = errors;
          let valid195 = true;
          const _errs354 = errors;
          if (data137 && typeof data137 == "object" && !Array.isArray(data137)) {
            let missing26;
            if (data137.kind === void 0 && (missing26 = "kind")) {
              const err293 = {};
              if (vErrors === null) {
                vErrors = [err293];
              } else {
                vErrors.push(err293);
              }
              errors++;
            } else {
              if (data137.kind !== void 0) {
                if ("secret" !== data137.kind) {
                  const err294 = {};
                  if (vErrors === null) {
                    vErrors = [err294];
                  } else {
                    vErrors.push(err294);
                  }
                  errors++;
                }
              }
            }
          }
          var _valid14 = _errs354 === errors;
          errors = _errs353;
          if (vErrors !== null) {
            if (_errs353) {
              vErrors.length = _errs353;
            } else {
              vErrors = null;
            }
          }
          if (_valid14) {
            const _errs356 = errors;
            if (data137 && typeof data137 == "object" && !Array.isArray(data137)) {
              if (data137.phase !== void 0) {
                if ("runtime" !== data137.phase) {
                  const err295 = { instancePath: instancePath + "/config/" + i29 + "/phase", schemaPath: "#/properties/config/items/allOf/0/then/properties/phase/const", keyword: "const", params: { allowedValue: "runtime" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err295];
                  } else {
                    vErrors.push(err295);
                  }
                  errors++;
                }
              }
            }
            var _valid14 = _errs356 === errors;
            valid195 = _valid14;
            if (valid195) {
              var props21 = {};
              props21.phase = true;
              props21.kind = true;
            }
          }
          if (!valid195) {
            const err296 = { instancePath: instancePath + "/config/" + i29, schemaPath: "#/properties/config/items/allOf/0/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
            if (vErrors === null) {
              vErrors = [err296];
            } else {
              vErrors.push(err296);
            }
            errors++;
          }
          const _errs359 = errors;
          let valid198 = true;
          const _errs360 = errors;
          if (data137 && typeof data137 == "object" && !Array.isArray(data137)) {
            let missing27;
            if (data137.name === void 0 && (missing27 = "name")) {
              const err297 = {};
              if (vErrors === null) {
                vErrors = [err297];
              } else {
                vErrors.push(err297);
              }
              errors++;
            } else {
              if (data137.name !== void 0) {
                let data140 = data137.name;
                if (!(data140 === "AUTH_DATABASE_URL" || data140 === "AUTH_SECRET_FILE" || data140 === "STAFF_CLIENT_SECRET_FILE" || data140 === "SMTP_PASSWORD_FILE" || data140 === "SMTP_USER")) {
                  const err298 = {};
                  if (vErrors === null) {
                    vErrors = [err298];
                  } else {
                    vErrors.push(err298);
                  }
                  errors++;
                }
              }
            }
          }
          var _valid15 = _errs360 === errors;
          errors = _errs359;
          if (vErrors !== null) {
            if (_errs359) {
              vErrors.length = _errs359;
            } else {
              vErrors = null;
            }
          }
          if (_valid15) {
            const _errs362 = errors;
            if (data137 && typeof data137 == "object" && !Array.isArray(data137)) {
              if (data137.kind !== void 0) {
                if ("secret" !== data137.kind) {
                  const err299 = { instancePath: instancePath + "/config/" + i29 + "/kind", schemaPath: "#/properties/config/items/allOf/1/then/properties/kind/const", keyword: "const", params: { allowedValue: "secret" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err299];
                  } else {
                    vErrors.push(err299);
                  }
                  errors++;
                }
              }
              if (data137.phase !== void 0) {
                if ("runtime" !== data137.phase) {
                  const err300 = { instancePath: instancePath + "/config/" + i29 + "/phase", schemaPath: "#/properties/config/items/allOf/1/then/properties/phase/const", keyword: "const", params: { allowedValue: "runtime" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err300];
                  } else {
                    vErrors.push(err300);
                  }
                  errors++;
                }
              }
            }
            var _valid15 = _errs362 === errors;
            valid198 = _valid15;
            if (valid198) {
              var props22 = {};
              props22.kind = true;
              props22.phase = true;
              props22.name = true;
            }
          }
          if (!valid198) {
            const err301 = { instancePath: instancePath + "/config/" + i29, schemaPath: "#/properties/config/items/allOf/1/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
            if (vErrors === null) {
              vErrors = [err301];
            } else {
              vErrors.push(err301);
            }
            errors++;
          }
          if (props21 !== true && props22 !== void 0) {
            if (props22 === true) {
              props21 = true;
            } else {
              props21 = props21 || {};
              Object.assign(props21, props22);
            }
          }
          if (data137 && typeof data137 == "object" && !Array.isArray(data137)) {
            if (data137.name === void 0) {
              const err302 = { instancePath: instancePath + "/config/" + i29, schemaPath: "#/properties/config/items/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
              if (vErrors === null) {
                vErrors = [err302];
              } else {
                vErrors.push(err302);
              }
              errors++;
            }
            if (data137.kind === void 0) {
              const err303 = { instancePath: instancePath + "/config/" + i29, schemaPath: "#/properties/config/items/required", keyword: "required", params: { missingProperty: "kind" }, message: "must have required property 'kind'" };
              if (vErrors === null) {
                vErrors = [err303];
              } else {
                vErrors.push(err303);
              }
              errors++;
            }
            if (data137.phase === void 0) {
              const err304 = { instancePath: instancePath + "/config/" + i29, schemaPath: "#/properties/config/items/required", keyword: "required", params: { missingProperty: "phase" }, message: "must have required property 'phase'" };
              if (vErrors === null) {
                vErrors = [err304];
              } else {
                vErrors.push(err304);
              }
              errors++;
            }
            if (data137.source === void 0) {
              const err305 = { instancePath: instancePath + "/config/" + i29, schemaPath: "#/properties/config/items/required", keyword: "required", params: { missingProperty: "source" }, message: "must have required property 'source'" };
              if (vErrors === null) {
                vErrors = [err305];
              } else {
                vErrors.push(err305);
              }
              errors++;
            }
            for (const key23 in data137) {
              if (!(key23 === "name" || key23 === "kind" || key23 === "phase" || key23 === "source" || key23 === "description")) {
                const err306 = { instancePath: instancePath + "/config/" + i29, schemaPath: "#/properties/config/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key23 }, message: "must NOT have additional properties" };
                if (vErrors === null) {
                  vErrors = [err306];
                } else {
                  vErrors.push(err306);
                }
                errors++;
              }
            }
            if (data137.name !== void 0) {
              let data143 = data137.name;
              if (typeof data143 !== "string") {
                const err307 = { instancePath: instancePath + "/config/" + i29 + "/name", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err307];
                } else {
                  vErrors.push(err307);
                }
                errors++;
              }
              const _errs371 = errors;
              const _errs372 = errors;
              if (typeof data143 === "string") {
                if (!pattern4.test(data143)) {
                  const err308 = {};
                  if (vErrors === null) {
                    vErrors = [err308];
                  } else {
                    vErrors.push(err308);
                  }
                  errors++;
                }
              }
              var valid204 = _errs372 === errors;
              if (valid204) {
                const err309 = { instancePath: instancePath + "/config/" + i29 + "/name", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err309];
                } else {
                  vErrors.push(err309);
                }
                errors++;
              } else {
                errors = _errs371;
                if (vErrors !== null) {
                  if (_errs371) {
                    vErrors.length = _errs371;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data143 === "string") {
                if (func2(data143) < 1) {
                  const err310 = { instancePath: instancePath + "/config/" + i29 + "/name", schemaPath: "#/properties/config/items/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err310];
                  } else {
                    vErrors.push(err310);
                  }
                  errors++;
                }
                if (!pattern53.test(data143)) {
                  const err311 = { instancePath: instancePath + "/config/" + i29 + "/name", schemaPath: "#/properties/config/items/properties/name/pattern", keyword: "pattern", params: { pattern: "^[A-Z][A-Z0-9_]*$" }, message: 'must match pattern "^[A-Z][A-Z0-9_]*$"' };
                  if (vErrors === null) {
                    vErrors = [err311];
                  } else {
                    vErrors.push(err311);
                  }
                  errors++;
                }
              } else {
                const err312 = { instancePath: instancePath + "/config/" + i29 + "/name", schemaPath: "#/properties/config/items/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err312];
                } else {
                  vErrors.push(err312);
                }
                errors++;
              }
            }
            if (data137.kind !== void 0) {
              let data144 = data137.kind;
              if (typeof data144 !== "string") {
                const err313 = { instancePath: instancePath + "/config/" + i29 + "/kind", schemaPath: "#/properties/config/items/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err313];
                } else {
                  vErrors.push(err313);
                }
                errors++;
              }
              if (!(data144 === "secret" || data144 === "setting")) {
                const err314 = { instancePath: instancePath + "/config/" + i29 + "/kind", schemaPath: "#/properties/config/items/properties/kind/enum", keyword: "enum", params: { allowedValues: schema31.properties.config.items.properties.kind.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err314];
                } else {
                  vErrors.push(err314);
                }
                errors++;
              }
              if (typeof data144 !== "string") {
                const err315 = { instancePath: instancePath + "/config/" + i29 + "/kind", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err315];
                } else {
                  vErrors.push(err315);
                }
                errors++;
              }
              const _errs378 = errors;
              const _errs379 = errors;
              if (typeof data144 === "string") {
                if (!pattern4.test(data144)) {
                  const err316 = {};
                  if (vErrors === null) {
                    vErrors = [err316];
                  } else {
                    vErrors.push(err316);
                  }
                  errors++;
                }
              }
              var valid207 = _errs379 === errors;
              if (valid207) {
                const err317 = { instancePath: instancePath + "/config/" + i29 + "/kind", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err317];
                } else {
                  vErrors.push(err317);
                }
                errors++;
              } else {
                errors = _errs378;
                if (vErrors !== null) {
                  if (_errs378) {
                    vErrors.length = _errs378;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
            if (data137.phase !== void 0) {
              let data145 = data137.phase;
              if (typeof data145 !== "string") {
                const err318 = { instancePath: instancePath + "/config/" + i29 + "/phase", schemaPath: "#/properties/config/items/properties/phase/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err318];
                } else {
                  vErrors.push(err318);
                }
                errors++;
              }
              if (!(data145 === "build" || data145 === "runtime")) {
                const err319 = { instancePath: instancePath + "/config/" + i29 + "/phase", schemaPath: "#/properties/config/items/properties/phase/enum", keyword: "enum", params: { allowedValues: schema31.properties.config.items.properties.phase.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err319];
                } else {
                  vErrors.push(err319);
                }
                errors++;
              }
              if (typeof data145 !== "string") {
                const err320 = { instancePath: instancePath + "/config/" + i29 + "/phase", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err320];
                } else {
                  vErrors.push(err320);
                }
                errors++;
              }
              const _errs385 = errors;
              const _errs386 = errors;
              if (typeof data145 === "string") {
                if (!pattern4.test(data145)) {
                  const err321 = {};
                  if (vErrors === null) {
                    vErrors = [err321];
                  } else {
                    vErrors.push(err321);
                  }
                  errors++;
                }
              }
              var valid210 = _errs386 === errors;
              if (valid210) {
                const err322 = { instancePath: instancePath + "/config/" + i29 + "/phase", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err322];
                } else {
                  vErrors.push(err322);
                }
                errors++;
              } else {
                errors = _errs385;
                if (vErrors !== null) {
                  if (_errs385) {
                    vErrors.length = _errs385;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
            if (data137.source !== void 0) {
              let data146 = data137.source;
              if (typeof data146 !== "string") {
                const err323 = { instancePath: instancePath + "/config/" + i29 + "/source", schemaPath: "#/properties/config/items/properties/source/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err323];
                } else {
                  vErrors.push(err323);
                }
                errors++;
              }
              if (!(data146 === "generated" || data146 === "person" || data146 === "host")) {
                const err324 = { instancePath: instancePath + "/config/" + i29 + "/source", schemaPath: "#/properties/config/items/properties/source/enum", keyword: "enum", params: { allowedValues: schema31.properties.config.items.properties.source.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err324];
                } else {
                  vErrors.push(err324);
                }
                errors++;
              }
              if (typeof data146 !== "string") {
                const err325 = { instancePath: instancePath + "/config/" + i29 + "/source", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err325];
                } else {
                  vErrors.push(err325);
                }
                errors++;
              }
              const _errs392 = errors;
              const _errs393 = errors;
              if (typeof data146 === "string") {
                if (!pattern4.test(data146)) {
                  const err326 = {};
                  if (vErrors === null) {
                    vErrors = [err326];
                  } else {
                    vErrors.push(err326);
                  }
                  errors++;
                }
              }
              var valid213 = _errs393 === errors;
              if (valid213) {
                const err327 = { instancePath: instancePath + "/config/" + i29 + "/source", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err327];
                } else {
                  vErrors.push(err327);
                }
                errors++;
              } else {
                errors = _errs392;
                if (vErrors !== null) {
                  if (_errs392) {
                    vErrors.length = _errs392;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
            if (data137.description !== void 0) {
              let data147 = data137.description;
              if (typeof data147 !== "string") {
                const err328 = { instancePath: instancePath + "/config/" + i29 + "/description", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err328];
                } else {
                  vErrors.push(err328);
                }
                errors++;
              }
              const _errs397 = errors;
              const _errs398 = errors;
              if (typeof data147 === "string") {
                if (!pattern4.test(data147)) {
                  const err329 = {};
                  if (vErrors === null) {
                    vErrors = [err329];
                  } else {
                    vErrors.push(err329);
                  }
                  errors++;
                }
              }
              var valid215 = _errs398 === errors;
              if (valid215) {
                const err330 = { instancePath: instancePath + "/config/" + i29 + "/description", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err330];
                } else {
                  vErrors.push(err330);
                }
                errors++;
              } else {
                errors = _errs397;
                if (vErrors !== null) {
                  if (_errs397) {
                    vErrors.length = _errs397;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
          } else {
            const err331 = { instancePath: instancePath + "/config/" + i29, schemaPath: "#/properties/config/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err331];
            } else {
              vErrors.push(err331);
            }
            errors++;
          }
        }
      } else {
        const err332 = { instancePath: instancePath + "/config", schemaPath: "#/properties/config/type", keyword: "type", params: { type: "array" }, message: "must be array" };
        if (vErrors === null) {
          vErrors = [err332];
        } else {
          vErrors.push(err332);
        }
        errors++;
      }
    }
    if (data.postgres !== void 0) {
      let data148 = data.postgres;
      if (data148 && typeof data148 == "object" && !Array.isArray(data148)) {
        if (data148.min_major === void 0) {
          const err333 = { instancePath: instancePath + "/postgres", schemaPath: "#/properties/postgres/required", keyword: "required", params: { missingProperty: "min_major" }, message: "must have required property 'min_major'" };
          if (vErrors === null) {
            vErrors = [err333];
          } else {
            vErrors.push(err333);
          }
          errors++;
        }
        if (data148.extensions === void 0) {
          const err334 = { instancePath: instancePath + "/postgres", schemaPath: "#/properties/postgres/required", keyword: "required", params: { missingProperty: "extensions" }, message: "must have required property 'extensions'" };
          if (vErrors === null) {
            vErrors = [err334];
          } else {
            vErrors.push(err334);
          }
          errors++;
        }
        if (data148.roles === void 0) {
          const err335 = { instancePath: instancePath + "/postgres", schemaPath: "#/properties/postgres/required", keyword: "required", params: { missingProperty: "roles" }, message: "must have required property 'roles'" };
          if (vErrors === null) {
            vErrors = [err335];
          } else {
            vErrors.push(err335);
          }
          errors++;
        }
        for (const key24 in data148) {
          const _errs401 = errors;
          if (typeof key24 !== "string") {
            const err336 = { instancePath: instancePath + "/postgres", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key24 };
            if (vErrors === null) {
              vErrors = [err336];
            } else {
              vErrors.push(err336);
            }
            errors++;
          }
          const _errs404 = errors;
          const _errs405 = errors;
          if (typeof key24 === "string") {
            if (!pattern4.test(key24)) {
              const err337 = {};
              if (vErrors === null) {
                vErrors = [err337];
              } else {
                vErrors.push(err337);
              }
              errors++;
            }
          }
          var valid218 = _errs405 === errors;
          if (valid218) {
            const err338 = { instancePath: instancePath + "/postgres", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key24 };
            if (vErrors === null) {
              vErrors = [err338];
            } else {
              vErrors.push(err338);
            }
            errors++;
          } else {
            errors = _errs404;
            if (vErrors !== null) {
              if (_errs404) {
                vErrors.length = _errs404;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key24 === "string") {
            if (!pattern5.test(key24)) {
              const err339 = { instancePath: instancePath + "/postgres", schemaPath: "#/properties/postgres/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key24 };
              if (vErrors === null) {
                vErrors = [err339];
              } else {
                vErrors.push(err339);
              }
              errors++;
            }
          }
          var valid216 = _errs401 === errors;
          if (!valid216) {
            const err340 = { instancePath: instancePath + "/postgres", schemaPath: "#/properties/postgres/propertyNames", keyword: "propertyNames", params: { propertyName: key24 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err340];
            } else {
              vErrors.push(err340);
            }
            errors++;
          }
        }
        for (const key25 in data148) {
          if (!(key25 === "min_major" || key25 === "extensions" || key25 === "roles" || key25 === "sign_in" || pattern63.test(key25))) {
            if (!validate21(data148[key25], { instancePath: instancePath + "/postgres/" + key25.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data148, parentDataProperty: key25, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data148.min_major !== void 0) {
          let data150 = data148.min_major;
          if (!(typeof data150 == "number" && (!(data150 % 1) && !isNaN(data150)) && isFinite(data150))) {
            const err341 = { instancePath: instancePath + "/postgres/min_major", schemaPath: "#/properties/postgres/properties/min_major/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            if (vErrors === null) {
              vErrors = [err341];
            } else {
              vErrors.push(err341);
            }
            errors++;
          }
          if (typeof data150 == "number" && isFinite(data150)) {
            if (data150 < 1 || isNaN(data150)) {
              const err342 = { instancePath: instancePath + "/postgres/min_major", schemaPath: "#/properties/postgres/properties/min_major/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
              if (vErrors === null) {
                vErrors = [err342];
              } else {
                vErrors.push(err342);
              }
              errors++;
            }
          }
        }
        if (data148.extensions !== void 0) {
          let data151 = data148.extensions;
          if (Array.isArray(data151)) {
            const len29 = data151.length;
            for (let i30 = 0; i30 < len29; i30++) {
              let data152 = data151[i30];
              if (typeof data152 !== "string") {
                const err343 = { instancePath: instancePath + "/postgres/extensions/" + i30, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err343];
                } else {
                  vErrors.push(err343);
                }
                errors++;
              }
              const _errs417 = errors;
              const _errs418 = errors;
              if (typeof data152 === "string") {
                if (!pattern4.test(data152)) {
                  const err344 = {};
                  if (vErrors === null) {
                    vErrors = [err344];
                  } else {
                    vErrors.push(err344);
                  }
                  errors++;
                }
              }
              var valid225 = _errs418 === errors;
              if (valid225) {
                const err345 = { instancePath: instancePath + "/postgres/extensions/" + i30, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err345];
                } else {
                  vErrors.push(err345);
                }
                errors++;
              } else {
                errors = _errs417;
                if (vErrors !== null) {
                  if (_errs417) {
                    vErrors.length = _errs417;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data152 === "string") {
                if (func2(data152) < 1) {
                  const err346 = { instancePath: instancePath + "/postgres/extensions/" + i30, schemaPath: "#/properties/postgres/properties/extensions/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err346];
                  } else {
                    vErrors.push(err346);
                  }
                  errors++;
                }
              } else {
                const err347 = { instancePath: instancePath + "/postgres/extensions/" + i30, schemaPath: "#/properties/postgres/properties/extensions/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err347];
                } else {
                  vErrors.push(err347);
                }
                errors++;
              }
            }
            let i31 = data151.length;
            let j1;
            if (i31 > 1) {
              const indices1 = {};
              for (; i31--; ) {
                let item1 = data151[i31];
                if (typeof item1 !== "string") {
                  continue;
                }
                if (typeof indices1[item1] == "number") {
                  j1 = indices1[item1];
                  const err348 = { instancePath: instancePath + "/postgres/extensions", schemaPath: "#/properties/postgres/properties/extensions/uniqueItems", keyword: "uniqueItems", params: { i: i31, j: j1 }, message: "must NOT have duplicate items (items ## " + j1 + " and " + i31 + " are identical)" };
                  if (vErrors === null) {
                    vErrors = [err348];
                  } else {
                    vErrors.push(err348);
                  }
                  errors++;
                  break;
                }
                indices1[item1] = i31;
              }
            }
          } else {
            const err349 = { instancePath: instancePath + "/postgres/extensions", schemaPath: "#/properties/postgres/properties/extensions/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            if (vErrors === null) {
              vErrors = [err349];
            } else {
              vErrors.push(err349);
            }
            errors++;
          }
        }
        if (data148.roles !== void 0) {
          let data153 = data148.roles;
          if (data153 && typeof data153 == "object" && !Array.isArray(data153)) {
            if (data153.migrate === void 0) {
              const err350 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/properties/postgres/properties/roles/required", keyword: "required", params: { missingProperty: "migrate" }, message: "must have required property 'migrate'" };
              if (vErrors === null) {
                vErrors = [err350];
              } else {
                vErrors.push(err350);
              }
              errors++;
            }
            if (data153.app === void 0) {
              const err351 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/properties/postgres/properties/roles/required", keyword: "required", params: { missingProperty: "app" }, message: "must have required property 'app'" };
              if (vErrors === null) {
                vErrors = [err351];
              } else {
                vErrors.push(err351);
              }
              errors++;
            }
            for (const key26 in data153) {
              const _errs421 = errors;
              if (typeof key26 !== "string") {
                const err352 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key26 };
                if (vErrors === null) {
                  vErrors = [err352];
                } else {
                  vErrors.push(err352);
                }
                errors++;
              }
              const _errs424 = errors;
              const _errs425 = errors;
              if (typeof key26 === "string") {
                if (!pattern4.test(key26)) {
                  const err353 = {};
                  if (vErrors === null) {
                    vErrors = [err353];
                  } else {
                    vErrors.push(err353);
                  }
                  errors++;
                }
              }
              var valid229 = _errs425 === errors;
              if (valid229) {
                const err354 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key26 };
                if (vErrors === null) {
                  vErrors = [err354];
                } else {
                  vErrors.push(err354);
                }
                errors++;
              } else {
                errors = _errs424;
                if (vErrors !== null) {
                  if (_errs424) {
                    vErrors.length = _errs424;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key26 === "string") {
                if (!pattern5.test(key26)) {
                  const err355 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/properties/postgres/properties/roles/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key26 };
                  if (vErrors === null) {
                    vErrors = [err355];
                  } else {
                    vErrors.push(err355);
                  }
                  errors++;
                }
              }
              var valid227 = _errs421 === errors;
              if (!valid227) {
                const err356 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/properties/postgres/properties/roles/propertyNames", keyword: "propertyNames", params: { propertyName: key26 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err356];
                } else {
                  vErrors.push(err356);
                }
                errors++;
              }
            }
            for (const key27 in data153) {
              if (!(key27 === "migrate" || key27 === "app" || key27 === "auth" || pattern67.test(key27))) {
                if (!validate21(data153[key27], { instancePath: instancePath + "/postgres/roles/" + key27.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data153, parentDataProperty: key27, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data153.migrate !== void 0) {
              if ("owner" !== data153.migrate) {
                const err357 = { instancePath: instancePath + "/postgres/roles/migrate", schemaPath: "#/properties/postgres/properties/roles/properties/migrate/const", keyword: "const", params: { allowedValue: "owner" }, message: "must be equal to constant" };
                if (vErrors === null) {
                  vErrors = [err357];
                } else {
                  vErrors.push(err357);
                }
                errors++;
              }
            }
            if (data153.app !== void 0) {
              if ("no-owner-no-bypassrls" !== data153.app) {
                const err358 = { instancePath: instancePath + "/postgres/roles/app", schemaPath: "#/properties/postgres/properties/roles/properties/app/const", keyword: "const", params: { allowedValue: "no-owner-no-bypassrls" }, message: "must be equal to constant" };
                if (vErrors === null) {
                  vErrors = [err358];
                } else {
                  vErrors.push(err358);
                }
                errors++;
              }
            }
            if (data153.auth !== void 0) {
              if ("no-owner-no-bypassrls" !== data153.auth) {
                const err359 = { instancePath: instancePath + "/postgres/roles/auth", schemaPath: "#/properties/postgres/properties/roles/properties/auth/const", keyword: "const", params: { allowedValue: "no-owner-no-bypassrls" }, message: "must be equal to constant" };
                if (vErrors === null) {
                  vErrors = [err359];
                } else {
                  vErrors.push(err359);
                }
                errors++;
              }
            }
            for (const key28 in data153) {
              if (pattern67.test(key28)) {
                const err360 = { instancePath: instancePath + "/postgres/roles/" + key28.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/postgres/properties/roles/patternProperties/%5E(%3F!(%3F%3Amigrate%7Capp%7Cauth)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err360];
                } else {
                  vErrors.push(err360);
                }
                errors++;
              }
            }
          } else {
            const err361 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/properties/postgres/properties/roles/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err361];
            } else {
              vErrors.push(err361);
            }
            errors++;
          }
        }
        if (data148.sign_in !== void 0) {
          let data159 = data148.sign_in;
          if (data159 && typeof data159 == "object" && !Array.isArray(data159)) {
            if (data159.schema === void 0) {
              const err362 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/required", keyword: "required", params: { missingProperty: "schema" }, message: "must have required property 'schema'" };
              if (vErrors === null) {
                vErrors = [err362];
              } else {
                vErrors.push(err362);
              }
              errors++;
            }
            if (data159.tables === void 0) {
              const err363 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/required", keyword: "required", params: { missingProperty: "tables" }, message: "must have required property 'tables'" };
              if (vErrors === null) {
                vErrors = [err363];
              } else {
                vErrors.push(err363);
              }
              errors++;
            }
            if (data159.owner === void 0) {
              const err364 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/required", keyword: "required", params: { missingProperty: "owner" }, message: "must have required property 'owner'" };
              if (vErrors === null) {
                vErrors = [err364];
              } else {
                vErrors.push(err364);
              }
              errors++;
            }
            if (data159.migration === void 0) {
              const err365 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/required", keyword: "required", params: { missingProperty: "migration" }, message: "must have required property 'migration'" };
              if (vErrors === null) {
                vErrors = [err365];
              } else {
                vErrors.push(err365);
              }
              errors++;
            }
            if (data159.runtime_role === void 0) {
              const err366 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/required", keyword: "required", params: { missingProperty: "runtime_role" }, message: "must have required property 'runtime_role'" };
              if (vErrors === null) {
                vErrors = [err366];
              } else {
                vErrors.push(err366);
              }
              errors++;
            }
            if (data159.permissions === void 0) {
              const err367 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/required", keyword: "required", params: { missingProperty: "permissions" }, message: "must have required property 'permissions'" };
              if (vErrors === null) {
                vErrors = [err367];
              } else {
                vErrors.push(err367);
              }
              errors++;
            }
            for (const key29 in data159) {
              const _errs433 = errors;
              if (typeof key29 !== "string") {
                const err368 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key29 };
                if (vErrors === null) {
                  vErrors = [err368];
                } else {
                  vErrors.push(err368);
                }
                errors++;
              }
              const _errs436 = errors;
              const _errs437 = errors;
              if (typeof key29 === "string") {
                if (!pattern4.test(key29)) {
                  const err369 = {};
                  if (vErrors === null) {
                    vErrors = [err369];
                  } else {
                    vErrors.push(err369);
                  }
                  errors++;
                }
              }
              var valid235 = _errs437 === errors;
              if (valid235) {
                const err370 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key29 };
                if (vErrors === null) {
                  vErrors = [err370];
                } else {
                  vErrors.push(err370);
                }
                errors++;
              } else {
                errors = _errs436;
                if (vErrors !== null) {
                  if (_errs436) {
                    vErrors.length = _errs436;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key29 === "string") {
                if (!pattern5.test(key29)) {
                  const err371 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key29 };
                  if (vErrors === null) {
                    vErrors = [err371];
                  } else {
                    vErrors.push(err371);
                  }
                  errors++;
                }
              }
              var valid233 = _errs433 === errors;
              if (!valid233) {
                const err372 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/propertyNames", keyword: "propertyNames", params: { propertyName: key29 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err372];
                } else {
                  vErrors.push(err372);
                }
                errors++;
              }
            }
            for (const key30 in data159) {
              if (!(key30 === "schema" || key30 === "tables" || key30 === "owner" || key30 === "migration" || key30 === "runtime_role" || key30 === "permissions" || pattern71.test(key30))) {
                if (!validate21(data159[key30], { instancePath: instancePath + "/postgres/sign_in/" + key30.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data159, parentDataProperty: key30, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data159.schema !== void 0) {
              let data161 = data159.schema;
              if (typeof data161 !== "string") {
                const err373 = { instancePath: instancePath + "/postgres/sign_in/schema", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err373];
                } else {
                  vErrors.push(err373);
                }
                errors++;
              }
              const _errs445 = errors;
              const _errs446 = errors;
              if (typeof data161 === "string") {
                if (!pattern4.test(data161)) {
                  const err374 = {};
                  if (vErrors === null) {
                    vErrors = [err374];
                  } else {
                    vErrors.push(err374);
                  }
                  errors++;
                }
              }
              var valid240 = _errs446 === errors;
              if (valid240) {
                const err375 = { instancePath: instancePath + "/postgres/sign_in/schema", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err375];
                } else {
                  vErrors.push(err375);
                }
                errors++;
              } else {
                errors = _errs445;
                if (vErrors !== null) {
                  if (_errs445) {
                    vErrors.length = _errs445;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data161 === "string") {
                if (func2(data161) < 1) {
                  const err376 = { instancePath: instancePath + "/postgres/sign_in/schema", schemaPath: "#/properties/postgres/properties/sign_in/properties/schema/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err376];
                  } else {
                    vErrors.push(err376);
                  }
                  errors++;
                }
              } else {
                const err377 = { instancePath: instancePath + "/postgres/sign_in/schema", schemaPath: "#/properties/postgres/properties/sign_in/properties/schema/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err377];
                } else {
                  vErrors.push(err377);
                }
                errors++;
              }
            }
            if (data159.tables !== void 0) {
              let data162 = data159.tables;
              if (Array.isArray(data162)) {
                if (data162.length < 1) {
                  const err378 = { instancePath: instancePath + "/postgres/sign_in/tables", schemaPath: "#/properties/postgres/properties/sign_in/properties/tables/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                  if (vErrors === null) {
                    vErrors = [err378];
                  } else {
                    vErrors.push(err378);
                  }
                  errors++;
                }
                const len30 = data162.length;
                for (let i32 = 0; i32 < len30; i32++) {
                  let data163 = data162[i32];
                  if (typeof data163 !== "string") {
                    const err379 = { instancePath: instancePath + "/postgres/sign_in/tables/" + i32, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err379];
                    } else {
                      vErrors.push(err379);
                    }
                    errors++;
                  }
                  const _errs454 = errors;
                  const _errs455 = errors;
                  if (typeof data163 === "string") {
                    if (!pattern4.test(data163)) {
                      const err380 = {};
                      if (vErrors === null) {
                        vErrors = [err380];
                      } else {
                        vErrors.push(err380);
                      }
                      errors++;
                    }
                  }
                  var valid245 = _errs455 === errors;
                  if (valid245) {
                    const err381 = { instancePath: instancePath + "/postgres/sign_in/tables/" + i32, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err381];
                    } else {
                      vErrors.push(err381);
                    }
                    errors++;
                  } else {
                    errors = _errs454;
                    if (vErrors !== null) {
                      if (_errs454) {
                        vErrors.length = _errs454;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data163 === "string") {
                    if (func2(data163) < 1) {
                      const err382 = { instancePath: instancePath + "/postgres/sign_in/tables/" + i32, schemaPath: "#/properties/postgres/properties/sign_in/properties/tables/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                      if (vErrors === null) {
                        vErrors = [err382];
                      } else {
                        vErrors.push(err382);
                      }
                      errors++;
                    }
                  } else {
                    const err383 = { instancePath: instancePath + "/postgres/sign_in/tables/" + i32, schemaPath: "#/properties/postgres/properties/sign_in/properties/tables/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err383];
                    } else {
                      vErrors.push(err383);
                    }
                    errors++;
                  }
                }
                let i33 = data162.length;
                let j2;
                if (i33 > 1) {
                  const indices2 = {};
                  for (; i33--; ) {
                    let item2 = data162[i33];
                    if (typeof item2 !== "string") {
                      continue;
                    }
                    if (typeof indices2[item2] == "number") {
                      j2 = indices2[item2];
                      const err384 = { instancePath: instancePath + "/postgres/sign_in/tables", schemaPath: "#/properties/postgres/properties/sign_in/properties/tables/uniqueItems", keyword: "uniqueItems", params: { i: i33, j: j2 }, message: "must NOT have duplicate items (items ## " + j2 + " and " + i33 + " are identical)" };
                      if (vErrors === null) {
                        vErrors = [err384];
                      } else {
                        vErrors.push(err384);
                      }
                      errors++;
                      break;
                    }
                    indices2[item2] = i33;
                  }
                }
              } else {
                const err385 = { instancePath: instancePath + "/postgres/sign_in/tables", schemaPath: "#/properties/postgres/properties/sign_in/properties/tables/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                if (vErrors === null) {
                  vErrors = [err385];
                } else {
                  vErrors.push(err385);
                }
                errors++;
              }
            }
            if (data159.owner !== void 0) {
              let data164 = data159.owner;
              if (typeof data164 !== "string") {
                const err386 = { instancePath: instancePath + "/postgres/sign_in/owner", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err386];
                } else {
                  vErrors.push(err386);
                }
                errors++;
              }
              const _errs461 = errors;
              const _errs462 = errors;
              if (typeof data164 === "string") {
                if (!pattern4.test(data164)) {
                  const err387 = {};
                  if (vErrors === null) {
                    vErrors = [err387];
                  } else {
                    vErrors.push(err387);
                  }
                  errors++;
                }
              }
              var valid249 = _errs462 === errors;
              if (valid249) {
                const err388 = { instancePath: instancePath + "/postgres/sign_in/owner", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err388];
                } else {
                  vErrors.push(err388);
                }
                errors++;
              } else {
                errors = _errs461;
                if (vErrors !== null) {
                  if (_errs461) {
                    vErrors.length = _errs461;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data164 === "string") {
                if (func2(data164) < 1) {
                  const err389 = { instancePath: instancePath + "/postgres/sign_in/owner", schemaPath: "#/properties/postgres/properties/sign_in/properties/owner/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err389];
                  } else {
                    vErrors.push(err389);
                  }
                  errors++;
                }
              } else {
                const err390 = { instancePath: instancePath + "/postgres/sign_in/owner", schemaPath: "#/properties/postgres/properties/sign_in/properties/owner/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err390];
                } else {
                  vErrors.push(err390);
                }
                errors++;
              }
            }
            if (data159.migration !== void 0) {
              if (!validate25(data159.migration, { instancePath: instancePath + "/postgres/sign_in/migration", parentData: data159, parentDataProperty: "migration", rootData, dynamicAnchors })) {
                vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
                errors = vErrors.length;
              }
            }
            if (data159.runtime_role !== void 0) {
              let data166 = data159.runtime_role;
              if (typeof data166 !== "string") {
                const err391 = { instancePath: instancePath + "/postgres/sign_in/runtime_role", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err391];
                } else {
                  vErrors.push(err391);
                }
                errors++;
              }
              const _errs469 = errors;
              const _errs470 = errors;
              if (typeof data166 === "string") {
                if (!pattern4.test(data166)) {
                  const err392 = {};
                  if (vErrors === null) {
                    vErrors = [err392];
                  } else {
                    vErrors.push(err392);
                  }
                  errors++;
                }
              }
              var valid252 = _errs470 === errors;
              if (valid252) {
                const err393 = { instancePath: instancePath + "/postgres/sign_in/runtime_role", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err393];
                } else {
                  vErrors.push(err393);
                }
                errors++;
              } else {
                errors = _errs469;
                if (vErrors !== null) {
                  if (_errs469) {
                    vErrors.length = _errs469;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data166 === "string") {
                if (func2(data166) < 1) {
                  const err394 = { instancePath: instancePath + "/postgres/sign_in/runtime_role", schemaPath: "#/properties/postgres/properties/sign_in/properties/runtime_role/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err394];
                  } else {
                    vErrors.push(err394);
                  }
                  errors++;
                }
              } else {
                const err395 = { instancePath: instancePath + "/postgres/sign_in/runtime_role", schemaPath: "#/properties/postgres/properties/sign_in/properties/runtime_role/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err395];
                } else {
                  vErrors.push(err395);
                }
                errors++;
              }
            }
            if (data159.permissions !== void 0) {
              let data167 = data159.permissions;
              if (typeof data167 !== "string") {
                const err396 = { instancePath: instancePath + "/postgres/sign_in/permissions", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err396];
                } else {
                  vErrors.push(err396);
                }
                errors++;
              }
              const _errs476 = errors;
              const _errs477 = errors;
              if (typeof data167 === "string") {
                if (!pattern4.test(data167)) {
                  const err397 = {};
                  if (vErrors === null) {
                    vErrors = [err397];
                  } else {
                    vErrors.push(err397);
                  }
                  errors++;
                }
              }
              var valid255 = _errs477 === errors;
              if (valid255) {
                const err398 = { instancePath: instancePath + "/postgres/sign_in/permissions", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err398];
                } else {
                  vErrors.push(err398);
                }
                errors++;
              } else {
                errors = _errs476;
                if (vErrors !== null) {
                  if (_errs476) {
                    vErrors.length = _errs476;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data167 === "string") {
                if (func2(data167) < 1) {
                  const err399 = { instancePath: instancePath + "/postgres/sign_in/permissions", schemaPath: "#/properties/postgres/properties/sign_in/properties/permissions/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err399];
                  } else {
                    vErrors.push(err399);
                  }
                  errors++;
                }
              } else {
                const err400 = { instancePath: instancePath + "/postgres/sign_in/permissions", schemaPath: "#/properties/postgres/properties/sign_in/properties/permissions/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err400];
                } else {
                  vErrors.push(err400);
                }
                errors++;
              }
            }
            for (const key31 in data159) {
              if (pattern71.test(key31)) {
                const err401 = { instancePath: instancePath + "/postgres/sign_in/" + key31.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/postgres/properties/sign_in/patternProperties/%5E(%3F!(%3F%3Aschema%7Ctables%7Cowner%7Cmigration%7Cruntime_role%7Cpermissions)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err401];
                } else {
                  vErrors.push(err401);
                }
                errors++;
              }
            }
          } else {
            const err402 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err402];
            } else {
              vErrors.push(err402);
            }
            errors++;
          }
        }
        for (const key32 in data148) {
          if (pattern63.test(key32)) {
            const err403 = { instancePath: instancePath + "/postgres/" + key32.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/postgres/patternProperties/%5E(%3F!(%3F%3Amin_major%7Cextensions%7Croles%7Csign_in)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err403];
            } else {
              vErrors.push(err403);
            }
            errors++;
          }
        }
      } else {
        const err404 = { instancePath: instancePath + "/postgres", schemaPath: "#/properties/postgres/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err404];
        } else {
          vErrors.push(err404);
        }
        errors++;
      }
    }
    if (data.files !== void 0) {
      let data170 = data.files;
      if (data170 && typeof data170 == "object" && !Array.isArray(data170)) {
        if (data170.port === void 0) {
          const err405 = { instancePath: instancePath + "/files", schemaPath: "#/properties/files/required", keyword: "required", params: { missingProperty: "port" }, message: "must have required property 'port'" };
          if (vErrors === null) {
            vErrors = [err405];
          } else {
            vErrors.push(err405);
          }
          errors++;
        }
        if (data170.buckets === void 0) {
          const err406 = { instancePath: instancePath + "/files", schemaPath: "#/properties/files/required", keyword: "required", params: { missingProperty: "buckets" }, message: "must have required property 'buckets'" };
          if (vErrors === null) {
            vErrors = [err406];
          } else {
            vErrors.push(err406);
          }
          errors++;
        }
        for (const key33 in data170) {
          const _errs480 = errors;
          if (typeof key33 !== "string") {
            const err407 = { instancePath: instancePath + "/files", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key33 };
            if (vErrors === null) {
              vErrors = [err407];
            } else {
              vErrors.push(err407);
            }
            errors++;
          }
          const _errs483 = errors;
          const _errs484 = errors;
          if (typeof key33 === "string") {
            if (!pattern4.test(key33)) {
              const err408 = {};
              if (vErrors === null) {
                vErrors = [err408];
              } else {
                vErrors.push(err408);
              }
              errors++;
            }
          }
          var valid260 = _errs484 === errors;
          if (valid260) {
            const err409 = { instancePath: instancePath + "/files", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key33 };
            if (vErrors === null) {
              vErrors = [err409];
            } else {
              vErrors.push(err409);
            }
            errors++;
          } else {
            errors = _errs483;
            if (vErrors !== null) {
              if (_errs483) {
                vErrors.length = _errs483;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key33 === "string") {
            if (!pattern5.test(key33)) {
              const err410 = { instancePath: instancePath + "/files", schemaPath: "#/properties/files/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key33 };
              if (vErrors === null) {
                vErrors = [err410];
              } else {
                vErrors.push(err410);
              }
              errors++;
            }
          }
          var valid258 = _errs480 === errors;
          if (!valid258) {
            const err411 = { instancePath: instancePath + "/files", schemaPath: "#/properties/files/propertyNames", keyword: "propertyNames", params: { propertyName: key33 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err411];
            } else {
              vErrors.push(err411);
            }
            errors++;
          }
        }
        for (const key34 in data170) {
          if (!(key34 === "port" || key34 === "buckets" || pattern81.test(key34))) {
            if (!validate21(data170[key34], { instancePath: instancePath + "/files/" + key34.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data170, parentDataProperty: key34, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data170.port !== void 0) {
          let data172 = data170.port;
          if (typeof data172 !== "string") {
            const err412 = { instancePath: instancePath + "/files/port", schemaPath: "#/properties/files/properties/port/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err412];
            } else {
              vErrors.push(err412);
            }
            errors++;
          }
          if (!(data172 === "s3" || data172 === "azure-blob")) {
            const err413 = { instancePath: instancePath + "/files/port", schemaPath: "#/properties/files/properties/port/enum", keyword: "enum", params: { allowedValues: schema31.properties.files.properties.port.enum }, message: "must be equal to one of the allowed values" };
            if (vErrors === null) {
              vErrors = [err413];
            } else {
              vErrors.push(err413);
            }
            errors++;
          }
          if (typeof data172 !== "string") {
            const err414 = { instancePath: instancePath + "/files/port", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err414];
            } else {
              vErrors.push(err414);
            }
            errors++;
          }
          const _errs492 = errors;
          const _errs493 = errors;
          if (typeof data172 === "string") {
            if (!pattern4.test(data172)) {
              const err415 = {};
              if (vErrors === null) {
                vErrors = [err415];
              } else {
                vErrors.push(err415);
              }
              errors++;
            }
          }
          var valid265 = _errs493 === errors;
          if (valid265) {
            const err416 = { instancePath: instancePath + "/files/port", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err416];
            } else {
              vErrors.push(err416);
            }
            errors++;
          } else {
            errors = _errs492;
            if (vErrors !== null) {
              if (_errs492) {
                vErrors.length = _errs492;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (data170.buckets !== void 0) {
          let data173 = data170.buckets;
          if (Array.isArray(data173)) {
            if (data173.length < 1) {
              const err417 = { instancePath: instancePath + "/files/buckets", schemaPath: "#/properties/files/properties/buckets/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
              if (vErrors === null) {
                vErrors = [err417];
              } else {
                vErrors.push(err417);
              }
              errors++;
            }
            const len31 = data173.length;
            for (let i34 = 0; i34 < len31; i34++) {
              let data174 = data173[i34];
              if (data174 && typeof data174 == "object" && !Array.isArray(data174)) {
                if (data174.name === void 0) {
                  const err418 = { instancePath: instancePath + "/files/buckets/" + i34, schemaPath: "#/properties/files/properties/buckets/items/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                  if (vErrors === null) {
                    vErrors = [err418];
                  } else {
                    vErrors.push(err418);
                  }
                  errors++;
                }
                if (data174.private === void 0) {
                  const err419 = { instancePath: instancePath + "/files/buckets/" + i34, schemaPath: "#/properties/files/properties/buckets/items/required", keyword: "required", params: { missingProperty: "private" }, message: "must have required property 'private'" };
                  if (vErrors === null) {
                    vErrors = [err419];
                  } else {
                    vErrors.push(err419);
                  }
                  errors++;
                }
                if (data174.link_minutes === void 0) {
                  const err420 = { instancePath: instancePath + "/files/buckets/" + i34, schemaPath: "#/properties/files/properties/buckets/items/required", keyword: "required", params: { missingProperty: "link_minutes" }, message: "must have required property 'link_minutes'" };
                  if (vErrors === null) {
                    vErrors = [err420];
                  } else {
                    vErrors.push(err420);
                  }
                  errors++;
                }
                for (const key35 in data174) {
                  const _errs498 = errors;
                  if (typeof key35 !== "string") {
                    const err421 = { instancePath: instancePath + "/files/buckets/" + i34, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key35 };
                    if (vErrors === null) {
                      vErrors = [err421];
                    } else {
                      vErrors.push(err421);
                    }
                    errors++;
                  }
                  const _errs501 = errors;
                  const _errs502 = errors;
                  if (typeof key35 === "string") {
                    if (!pattern4.test(key35)) {
                      const err422 = {};
                      if (vErrors === null) {
                        vErrors = [err422];
                      } else {
                        vErrors.push(err422);
                      }
                      errors++;
                    }
                  }
                  var valid270 = _errs502 === errors;
                  if (valid270) {
                    const err423 = { instancePath: instancePath + "/files/buckets/" + i34, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key35 };
                    if (vErrors === null) {
                      vErrors = [err423];
                    } else {
                      vErrors.push(err423);
                    }
                    errors++;
                  } else {
                    errors = _errs501;
                    if (vErrors !== null) {
                      if (_errs501) {
                        vErrors.length = _errs501;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof key35 === "string") {
                    if (!pattern5.test(key35)) {
                      const err424 = { instancePath: instancePath + "/files/buckets/" + i34, schemaPath: "#/properties/files/properties/buckets/items/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key35 };
                      if (vErrors === null) {
                        vErrors = [err424];
                      } else {
                        vErrors.push(err424);
                      }
                      errors++;
                    }
                  }
                  var valid268 = _errs498 === errors;
                  if (!valid268) {
                    const err425 = { instancePath: instancePath + "/files/buckets/" + i34, schemaPath: "#/properties/files/properties/buckets/items/propertyNames", keyword: "propertyNames", params: { propertyName: key35 }, message: "property name must be valid" };
                    if (vErrors === null) {
                      vErrors = [err425];
                    } else {
                      vErrors.push(err425);
                    }
                    errors++;
                  }
                }
                for (const key36 in data174) {
                  if (!(key36 === "name" || key36 === "private" || key36 === "link_minutes" || pattern85.test(key36))) {
                    if (!validate21(data174[key36], { instancePath: instancePath + "/files/buckets/" + i34 + "/" + key36.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data174, parentDataProperty: key36, rootData, dynamicAnchors })) {
                      vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                      errors = vErrors.length;
                    }
                  }
                }
                if (data174.name !== void 0) {
                  let data176 = data174.name;
                  if (typeof data176 !== "string") {
                    const err426 = { instancePath: instancePath + "/files/buckets/" + i34 + "/name", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err426];
                    } else {
                      vErrors.push(err426);
                    }
                    errors++;
                  }
                  const _errs510 = errors;
                  const _errs511 = errors;
                  if (typeof data176 === "string") {
                    if (!pattern4.test(data176)) {
                      const err427 = {};
                      if (vErrors === null) {
                        vErrors = [err427];
                      } else {
                        vErrors.push(err427);
                      }
                      errors++;
                    }
                  }
                  var valid275 = _errs511 === errors;
                  if (valid275) {
                    const err428 = { instancePath: instancePath + "/files/buckets/" + i34 + "/name", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err428];
                    } else {
                      vErrors.push(err428);
                    }
                    errors++;
                  } else {
                    errors = _errs510;
                    if (vErrors !== null) {
                      if (_errs510) {
                        vErrors.length = _errs510;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data176 === "string") {
                    if (func2(data176) < 1) {
                      const err429 = { instancePath: instancePath + "/files/buckets/" + i34 + "/name", schemaPath: "#/properties/files/properties/buckets/items/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                      if (vErrors === null) {
                        vErrors = [err429];
                      } else {
                        vErrors.push(err429);
                      }
                      errors++;
                    }
                    if (!pattern17.test(data176)) {
                      const err430 = { instancePath: instancePath + "/files/buckets/" + i34 + "/name", schemaPath: "#/properties/files/properties/buckets/items/properties/name/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$" }, message: 'must match pattern "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$"' };
                      if (vErrors === null) {
                        vErrors = [err430];
                      } else {
                        vErrors.push(err430);
                      }
                      errors++;
                    }
                  } else {
                    const err431 = { instancePath: instancePath + "/files/buckets/" + i34 + "/name", schemaPath: "#/properties/files/properties/buckets/items/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err431];
                    } else {
                      vErrors.push(err431);
                    }
                    errors++;
                  }
                }
                if (data174.private !== void 0) {
                  if (typeof data174.private !== "boolean") {
                    const err432 = { instancePath: instancePath + "/files/buckets/" + i34 + "/private", schemaPath: "#/properties/files/properties/buckets/items/properties/private/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                    if (vErrors === null) {
                      vErrors = [err432];
                    } else {
                      vErrors.push(err432);
                    }
                    errors++;
                  }
                }
                if (data174.link_minutes !== void 0) {
                  let data178 = data174.link_minutes;
                  if (!(typeof data178 == "number" && (!(data178 % 1) && !isNaN(data178)) && isFinite(data178))) {
                    const err433 = { instancePath: instancePath + "/files/buckets/" + i34 + "/link_minutes", schemaPath: "#/properties/files/properties/buckets/items/properties/link_minutes/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    if (vErrors === null) {
                      vErrors = [err433];
                    } else {
                      vErrors.push(err433);
                    }
                    errors++;
                  }
                  if (typeof data178 == "number" && isFinite(data178)) {
                    if (data178 < 1 || isNaN(data178)) {
                      const err434 = { instancePath: instancePath + "/files/buckets/" + i34 + "/link_minutes", schemaPath: "#/properties/files/properties/buckets/items/properties/link_minutes/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                      if (vErrors === null) {
                        vErrors = [err434];
                      } else {
                        vErrors.push(err434);
                      }
                      errors++;
                    }
                  }
                }
                for (const key37 in data174) {
                  if (pattern85.test(key37)) {
                    const err435 = { instancePath: instancePath + "/files/buckets/" + i34 + "/" + key37.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/files/properties/buckets/items/patternProperties/%5E(%3F!(%3F%3Aname%7Cprivate%7Clink_minutes)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                    if (vErrors === null) {
                      vErrors = [err435];
                    } else {
                      vErrors.push(err435);
                    }
                    errors++;
                  }
                }
              } else {
                const err436 = { instancePath: instancePath + "/files/buckets/" + i34, schemaPath: "#/properties/files/properties/buckets/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                if (vErrors === null) {
                  vErrors = [err436];
                } else {
                  vErrors.push(err436);
                }
                errors++;
              }
            }
          } else {
            const err437 = { instancePath: instancePath + "/files/buckets", schemaPath: "#/properties/files/properties/buckets/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            if (vErrors === null) {
              vErrors = [err437];
            } else {
              vErrors.push(err437);
            }
            errors++;
          }
        }
        for (const key38 in data170) {
          if (pattern81.test(key38)) {
            const err438 = { instancePath: instancePath + "/files/" + key38.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/files/patternProperties/%5E(%3F!(%3F%3Aport%7Cbuckets)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err438];
            } else {
              vErrors.push(err438);
            }
            errors++;
          }
        }
      } else {
        const err439 = { instancePath: instancePath + "/files", schemaPath: "#/properties/files/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err439];
        } else {
          vErrors.push(err439);
        }
        errors++;
      }
    }
    if (data.email !== void 0) {
      let data181 = data.email;
      if (data181 && typeof data181 == "object" && !Array.isArray(data181)) {
        if (data181.transport === void 0) {
          const err440 = { instancePath: instancePath + "/email", schemaPath: "#/properties/email/required", keyword: "required", params: { missingProperty: "transport" }, message: "must have required property 'transport'" };
          if (vErrors === null) {
            vErrors = [err440];
          } else {
            vErrors.push(err440);
          }
          errors++;
        }
        if (data181.sender_domain === void 0) {
          const err441 = { instancePath: instancePath + "/email", schemaPath: "#/properties/email/required", keyword: "required", params: { missingProperty: "sender_domain" }, message: "must have required property 'sender_domain'" };
          if (vErrors === null) {
            vErrors = [err441];
          } else {
            vErrors.push(err441);
          }
          errors++;
        }
        if (data181.inbound === void 0) {
          const err442 = { instancePath: instancePath + "/email", schemaPath: "#/properties/email/required", keyword: "required", params: { missingProperty: "inbound" }, message: "must have required property 'inbound'" };
          if (vErrors === null) {
            vErrors = [err442];
          } else {
            vErrors.push(err442);
          }
          errors++;
        }
        for (const key39 in data181) {
          const _errs518 = errors;
          if (typeof key39 !== "string") {
            const err443 = { instancePath: instancePath + "/email", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key39 };
            if (vErrors === null) {
              vErrors = [err443];
            } else {
              vErrors.push(err443);
            }
            errors++;
          }
          const _errs521 = errors;
          const _errs522 = errors;
          if (typeof key39 === "string") {
            if (!pattern4.test(key39)) {
              const err444 = {};
              if (vErrors === null) {
                vErrors = [err444];
              } else {
                vErrors.push(err444);
              }
              errors++;
            }
          }
          var valid280 = _errs522 === errors;
          if (valid280) {
            const err445 = { instancePath: instancePath + "/email", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key39 };
            if (vErrors === null) {
              vErrors = [err445];
            } else {
              vErrors.push(err445);
            }
            errors++;
          } else {
            errors = _errs521;
            if (vErrors !== null) {
              if (_errs521) {
                vErrors.length = _errs521;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key39 === "string") {
            if (!pattern5.test(key39)) {
              const err446 = { instancePath: instancePath + "/email", schemaPath: "#/properties/email/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key39 };
              if (vErrors === null) {
                vErrors = [err446];
              } else {
                vErrors.push(err446);
              }
              errors++;
            }
          }
          var valid278 = _errs518 === errors;
          if (!valid278) {
            const err447 = { instancePath: instancePath + "/email", schemaPath: "#/properties/email/propertyNames", keyword: "propertyNames", params: { propertyName: key39 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err447];
            } else {
              vErrors.push(err447);
            }
            errors++;
          }
        }
        for (const key40 in data181) {
          if (!(key40 === "transport" || key40 === "sender_domain" || key40 === "inbound" || pattern92.test(key40))) {
            if (!validate21(data181[key40], { instancePath: instancePath + "/email/" + key40.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data181, parentDataProperty: key40, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data181.transport !== void 0) {
          if ("smtp" !== data181.transport) {
            const err448 = { instancePath: instancePath + "/email/transport", schemaPath: "#/properties/email/properties/transport/const", keyword: "const", params: { allowedValue: "smtp" }, message: "must be equal to constant" };
            if (vErrors === null) {
              vErrors = [err448];
            } else {
              vErrors.push(err448);
            }
            errors++;
          }
        }
        if (data181.sender_domain !== void 0) {
          let data184 = data181.sender_domain;
          if (typeof data184 !== "string") {
            const err449 = { instancePath: instancePath + "/email/sender_domain", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err449];
            } else {
              vErrors.push(err449);
            }
            errors++;
          }
          const _errs531 = errors;
          const _errs532 = errors;
          if (typeof data184 === "string") {
            if (!pattern4.test(data184)) {
              const err450 = {};
              if (vErrors === null) {
                vErrors = [err450];
              } else {
                vErrors.push(err450);
              }
              errors++;
            }
          }
          var valid285 = _errs532 === errors;
          if (valid285) {
            const err451 = { instancePath: instancePath + "/email/sender_domain", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err451];
            } else {
              vErrors.push(err451);
            }
            errors++;
          } else {
            errors = _errs531;
            if (vErrors !== null) {
              if (_errs531) {
                vErrors.length = _errs531;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data184 === "string") {
            if (func2(data184) < 1) {
              const err452 = { instancePath: instancePath + "/email/sender_domain", schemaPath: "#/properties/email/properties/sender_domain/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err452];
              } else {
                vErrors.push(err452);
              }
              errors++;
            }
            if (!pattern94.test(data184)) {
              const err453 = { instancePath: instancePath + "/email/sender_domain", schemaPath: "#/properties/email/properties/sender_domain/pattern", keyword: "pattern", params: { pattern: "^(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}$" }, message: 'must match pattern "^(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}$"' };
              if (vErrors === null) {
                vErrors = [err453];
              } else {
                vErrors.push(err453);
              }
              errors++;
            }
          } else {
            const err454 = { instancePath: instancePath + "/email/sender_domain", schemaPath: "#/properties/email/properties/sender_domain/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err454];
            } else {
              vErrors.push(err454);
            }
            errors++;
          }
        }
        if (data181.inbound !== void 0) {
          if (typeof data181.inbound !== "boolean") {
            const err455 = { instancePath: instancePath + "/email/inbound", schemaPath: "#/properties/email/properties/inbound/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
            if (vErrors === null) {
              vErrors = [err455];
            } else {
              vErrors.push(err455);
            }
            errors++;
          }
        }
        for (const key41 in data181) {
          if (pattern92.test(key41)) {
            const err456 = { instancePath: instancePath + "/email/" + key41.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/email/patternProperties/%5E(%3F!(%3F%3Atransport%7Csender_domain%7Cinbound)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err456];
            } else {
              vErrors.push(err456);
            }
            errors++;
          }
        }
      } else {
        const err457 = { instancePath: instancePath + "/email", schemaPath: "#/properties/email/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err457];
        } else {
          vErrors.push(err457);
        }
        errors++;
      }
    }
    if (data.jobs !== void 0) {
      let data187 = data.jobs;
      if (data187 && typeof data187 == "object" && !Array.isArray(data187)) {
        if (data187.library === void 0) {
          const err458 = { instancePath: instancePath + "/jobs", schemaPath: "#/properties/jobs/required", keyword: "required", params: { missingProperty: "library" }, message: "must have required property 'library'" };
          if (vErrors === null) {
            vErrors = [err458];
          } else {
            vErrors.push(err458);
          }
          errors++;
        }
        if (data187.runner === void 0) {
          const err459 = { instancePath: instancePath + "/jobs", schemaPath: "#/properties/jobs/required", keyword: "required", params: { missingProperty: "runner" }, message: "must have required property 'runner'" };
          if (vErrors === null) {
            vErrors = [err459];
          } else {
            vErrors.push(err459);
          }
          errors++;
        }
        if (data187.longest_job_seconds === void 0) {
          const err460 = { instancePath: instancePath + "/jobs", schemaPath: "#/properties/jobs/required", keyword: "required", params: { missingProperty: "longest_job_seconds" }, message: "must have required property 'longest_job_seconds'" };
          if (vErrors === null) {
            vErrors = [err460];
          } else {
            vErrors.push(err460);
          }
          errors++;
        }
        if (data187.schedules === void 0) {
          const err461 = { instancePath: instancePath + "/jobs", schemaPath: "#/properties/jobs/required", keyword: "required", params: { missingProperty: "schedules" }, message: "must have required property 'schedules'" };
          if (vErrors === null) {
            vErrors = [err461];
          } else {
            vErrors.push(err461);
          }
          errors++;
        }
        for (const key42 in data187) {
          const _errs537 = errors;
          if (typeof key42 !== "string") {
            const err462 = { instancePath: instancePath + "/jobs", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key42 };
            if (vErrors === null) {
              vErrors = [err462];
            } else {
              vErrors.push(err462);
            }
            errors++;
          }
          const _errs540 = errors;
          const _errs541 = errors;
          if (typeof key42 === "string") {
            if (!pattern4.test(key42)) {
              const err463 = {};
              if (vErrors === null) {
                vErrors = [err463];
              } else {
                vErrors.push(err463);
              }
              errors++;
            }
          }
          var valid289 = _errs541 === errors;
          if (valid289) {
            const err464 = { instancePath: instancePath + "/jobs", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key42 };
            if (vErrors === null) {
              vErrors = [err464];
            } else {
              vErrors.push(err464);
            }
            errors++;
          } else {
            errors = _errs540;
            if (vErrors !== null) {
              if (_errs540) {
                vErrors.length = _errs540;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key42 === "string") {
            if (!pattern5.test(key42)) {
              const err465 = { instancePath: instancePath + "/jobs", schemaPath: "#/properties/jobs/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key42 };
              if (vErrors === null) {
                vErrors = [err465];
              } else {
                vErrors.push(err465);
              }
              errors++;
            }
          }
          var valid287 = _errs537 === errors;
          if (!valid287) {
            const err466 = { instancePath: instancePath + "/jobs", schemaPath: "#/properties/jobs/propertyNames", keyword: "propertyNames", params: { propertyName: key42 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err466];
            } else {
              vErrors.push(err466);
            }
            errors++;
          }
        }
        for (const key43 in data187) {
          if (!(key43 === "library" || key43 === "runner" || key43 === "longest_job_seconds" || key43 === "schedules" || pattern98.test(key43))) {
            if (!validate21(data187[key43], { instancePath: instancePath + "/jobs/" + key43.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data187, parentDataProperty: key43, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data187.library !== void 0) {
          let data189 = data187.library;
          if (typeof data189 !== "string") {
            const err467 = { instancePath: instancePath + "/jobs/library", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err467];
            } else {
              vErrors.push(err467);
            }
            errors++;
          }
          const _errs549 = errors;
          const _errs550 = errors;
          if (typeof data189 === "string") {
            if (!pattern4.test(data189)) {
              const err468 = {};
              if (vErrors === null) {
                vErrors = [err468];
              } else {
                vErrors.push(err468);
              }
              errors++;
            }
          }
          var valid294 = _errs550 === errors;
          if (valid294) {
            const err469 = { instancePath: instancePath + "/jobs/library", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err469];
            } else {
              vErrors.push(err469);
            }
            errors++;
          } else {
            errors = _errs549;
            if (vErrors !== null) {
              if (_errs549) {
                vErrors.length = _errs549;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data189 === "string") {
            if (func2(data189) < 1) {
              const err470 = { instancePath: instancePath + "/jobs/library", schemaPath: "#/properties/jobs/properties/library/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err470];
              } else {
                vErrors.push(err470);
              }
              errors++;
            }
          } else {
            const err471 = { instancePath: instancePath + "/jobs/library", schemaPath: "#/properties/jobs/properties/library/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err471];
            } else {
              vErrors.push(err471);
            }
            errors++;
          }
        }
        if (data187.runner !== void 0) {
          let data190 = data187.runner;
          if (typeof data190 !== "string") {
            const err472 = { instancePath: instancePath + "/jobs/runner", schemaPath: "#/properties/jobs/properties/runner/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err472];
            } else {
              vErrors.push(err472);
            }
            errors++;
          }
          if (!(data190 === "worker" || data190 === "in-app" || data190 === "host-tick")) {
            const err473 = { instancePath: instancePath + "/jobs/runner", schemaPath: "#/properties/jobs/properties/runner/enum", keyword: "enum", params: { allowedValues: schema31.properties.jobs.properties.runner.enum }, message: "must be equal to one of the allowed values" };
            if (vErrors === null) {
              vErrors = [err473];
            } else {
              vErrors.push(err473);
            }
            errors++;
          }
          if (typeof data190 !== "string") {
            const err474 = { instancePath: instancePath + "/jobs/runner", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err474];
            } else {
              vErrors.push(err474);
            }
            errors++;
          }
          const _errs556 = errors;
          const _errs557 = errors;
          if (typeof data190 === "string") {
            if (!pattern4.test(data190)) {
              const err475 = {};
              if (vErrors === null) {
                vErrors = [err475];
              } else {
                vErrors.push(err475);
              }
              errors++;
            }
          }
          var valid297 = _errs557 === errors;
          if (valid297) {
            const err476 = { instancePath: instancePath + "/jobs/runner", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err476];
            } else {
              vErrors.push(err476);
            }
            errors++;
          } else {
            errors = _errs556;
            if (vErrors !== null) {
              if (_errs556) {
                vErrors.length = _errs556;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (data187.longest_job_seconds !== void 0) {
          let data191 = data187.longest_job_seconds;
          if (!(typeof data191 == "number" && (!(data191 % 1) && !isNaN(data191)) && isFinite(data191))) {
            const err477 = { instancePath: instancePath + "/jobs/longest_job_seconds", schemaPath: "#/properties/jobs/properties/longest_job_seconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            if (vErrors === null) {
              vErrors = [err477];
            } else {
              vErrors.push(err477);
            }
            errors++;
          }
          if (typeof data191 == "number" && isFinite(data191)) {
            if (data191 < 1 || isNaN(data191)) {
              const err478 = { instancePath: instancePath + "/jobs/longest_job_seconds", schemaPath: "#/properties/jobs/properties/longest_job_seconds/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
              if (vErrors === null) {
                vErrors = [err478];
              } else {
                vErrors.push(err478);
              }
              errors++;
            }
          }
        }
        if (data187.schedules !== void 0) {
          let data192 = data187.schedules;
          if (Array.isArray(data192)) {
            const len32 = data192.length;
            for (let i35 = 0; i35 < len32; i35++) {
              let data193 = data192[i35];
              if (data193 && typeof data193 == "object" && !Array.isArray(data193)) {
                if (data193.name === void 0) {
                  const err479 = { instancePath: instancePath + "/jobs/schedules/" + i35, schemaPath: "#/properties/jobs/properties/schedules/items/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                  if (vErrors === null) {
                    vErrors = [err479];
                  } else {
                    vErrors.push(err479);
                  }
                  errors++;
                }
                if (data193.cron === void 0) {
                  const err480 = { instancePath: instancePath + "/jobs/schedules/" + i35, schemaPath: "#/properties/jobs/properties/schedules/items/required", keyword: "required", params: { missingProperty: "cron" }, message: "must have required property 'cron'" };
                  if (vErrors === null) {
                    vErrors = [err480];
                  } else {
                    vErrors.push(err480);
                  }
                  errors++;
                }
                for (const key44 in data193) {
                  const _errs564 = errors;
                  if (typeof key44 !== "string") {
                    const err481 = { instancePath: instancePath + "/jobs/schedules/" + i35, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key44 };
                    if (vErrors === null) {
                      vErrors = [err481];
                    } else {
                      vErrors.push(err481);
                    }
                    errors++;
                  }
                  const _errs567 = errors;
                  const _errs568 = errors;
                  if (typeof key44 === "string") {
                    if (!pattern4.test(key44)) {
                      const err482 = {};
                      if (vErrors === null) {
                        vErrors = [err482];
                      } else {
                        vErrors.push(err482);
                      }
                      errors++;
                    }
                  }
                  var valid302 = _errs568 === errors;
                  if (valid302) {
                    const err483 = { instancePath: instancePath + "/jobs/schedules/" + i35, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key44 };
                    if (vErrors === null) {
                      vErrors = [err483];
                    } else {
                      vErrors.push(err483);
                    }
                    errors++;
                  } else {
                    errors = _errs567;
                    if (vErrors !== null) {
                      if (_errs567) {
                        vErrors.length = _errs567;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof key44 === "string") {
                    if (!pattern5.test(key44)) {
                      const err484 = { instancePath: instancePath + "/jobs/schedules/" + i35, schemaPath: "#/properties/jobs/properties/schedules/items/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key44 };
                      if (vErrors === null) {
                        vErrors = [err484];
                      } else {
                        vErrors.push(err484);
                      }
                      errors++;
                    }
                  }
                  var valid300 = _errs564 === errors;
                  if (!valid300) {
                    const err485 = { instancePath: instancePath + "/jobs/schedules/" + i35, schemaPath: "#/properties/jobs/properties/schedules/items/propertyNames", keyword: "propertyNames", params: { propertyName: key44 }, message: "property name must be valid" };
                    if (vErrors === null) {
                      vErrors = [err485];
                    } else {
                      vErrors.push(err485);
                    }
                    errors++;
                  }
                }
                for (const key45 in data193) {
                  if (!(key45 === "name" || key45 === "cron" || pattern103.test(key45))) {
                    if (!validate21(data193[key45], { instancePath: instancePath + "/jobs/schedules/" + i35 + "/" + key45.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data193, parentDataProperty: key45, rootData, dynamicAnchors })) {
                      vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                      errors = vErrors.length;
                    }
                  }
                }
                if (data193.name !== void 0) {
                  let data195 = data193.name;
                  if (typeof data195 !== "string") {
                    const err486 = { instancePath: instancePath + "/jobs/schedules/" + i35 + "/name", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err486];
                    } else {
                      vErrors.push(err486);
                    }
                    errors++;
                  }
                  const _errs576 = errors;
                  const _errs577 = errors;
                  if (typeof data195 === "string") {
                    if (!pattern4.test(data195)) {
                      const err487 = {};
                      if (vErrors === null) {
                        vErrors = [err487];
                      } else {
                        vErrors.push(err487);
                      }
                      errors++;
                    }
                  }
                  var valid307 = _errs577 === errors;
                  if (valid307) {
                    const err488 = { instancePath: instancePath + "/jobs/schedules/" + i35 + "/name", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err488];
                    } else {
                      vErrors.push(err488);
                    }
                    errors++;
                  } else {
                    errors = _errs576;
                    if (vErrors !== null) {
                      if (_errs576) {
                        vErrors.length = _errs576;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data195 === "string") {
                    if (func2(data195) < 1) {
                      const err489 = { instancePath: instancePath + "/jobs/schedules/" + i35 + "/name", schemaPath: "#/properties/jobs/properties/schedules/items/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                      if (vErrors === null) {
                        vErrors = [err489];
                      } else {
                        vErrors.push(err489);
                      }
                      errors++;
                    }
                    if (!pattern17.test(data195)) {
                      const err490 = { instancePath: instancePath + "/jobs/schedules/" + i35 + "/name", schemaPath: "#/properties/jobs/properties/schedules/items/properties/name/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$" }, message: 'must match pattern "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$"' };
                      if (vErrors === null) {
                        vErrors = [err490];
                      } else {
                        vErrors.push(err490);
                      }
                      errors++;
                    }
                  } else {
                    const err491 = { instancePath: instancePath + "/jobs/schedules/" + i35 + "/name", schemaPath: "#/properties/jobs/properties/schedules/items/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err491];
                    } else {
                      vErrors.push(err491);
                    }
                    errors++;
                  }
                }
                if (data193.cron !== void 0) {
                  let data196 = data193.cron;
                  if (typeof data196 !== "string") {
                    const err492 = { instancePath: instancePath + "/jobs/schedules/" + i35 + "/cron", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err492];
                    } else {
                      vErrors.push(err492);
                    }
                    errors++;
                  }
                  const _errs583 = errors;
                  const _errs584 = errors;
                  if (typeof data196 === "string") {
                    if (!pattern4.test(data196)) {
                      const err493 = {};
                      if (vErrors === null) {
                        vErrors = [err493];
                      } else {
                        vErrors.push(err493);
                      }
                      errors++;
                    }
                  }
                  var valid310 = _errs584 === errors;
                  if (valid310) {
                    const err494 = { instancePath: instancePath + "/jobs/schedules/" + i35 + "/cron", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err494];
                    } else {
                      vErrors.push(err494);
                    }
                    errors++;
                  } else {
                    errors = _errs583;
                    if (vErrors !== null) {
                      if (_errs583) {
                        vErrors.length = _errs583;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data196 === "string") {
                    if (func2(data196) < 1) {
                      const err495 = { instancePath: instancePath + "/jobs/schedules/" + i35 + "/cron", schemaPath: "#/properties/jobs/properties/schedules/items/properties/cron/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                      if (vErrors === null) {
                        vErrors = [err495];
                      } else {
                        vErrors.push(err495);
                      }
                      errors++;
                    }
                    if (!pattern107.test(data196)) {
                      const err496 = { instancePath: instancePath + "/jobs/schedules/" + i35 + "/cron", schemaPath: "#/properties/jobs/properties/schedules/items/properties/cron/pattern", keyword: "pattern", params: { pattern: "^\\S+(?:[ \\t]+\\S+){4}$" }, message: 'must match pattern "^\\S+(?:[ \\t]+\\S+){4}$"' };
                      if (vErrors === null) {
                        vErrors = [err496];
                      } else {
                        vErrors.push(err496);
                      }
                      errors++;
                    }
                  } else {
                    const err497 = { instancePath: instancePath + "/jobs/schedules/" + i35 + "/cron", schemaPath: "#/properties/jobs/properties/schedules/items/properties/cron/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err497];
                    } else {
                      vErrors.push(err497);
                    }
                    errors++;
                  }
                }
                for (const key46 in data193) {
                  if (pattern103.test(key46)) {
                    const err498 = { instancePath: instancePath + "/jobs/schedules/" + i35 + "/" + key46.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/jobs/properties/schedules/items/patternProperties/%5E(%3F!(%3F%3Aname%7Ccron)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                    if (vErrors === null) {
                      vErrors = [err498];
                    } else {
                      vErrors.push(err498);
                    }
                    errors++;
                  }
                }
              } else {
                const err499 = { instancePath: instancePath + "/jobs/schedules/" + i35, schemaPath: "#/properties/jobs/properties/schedules/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                if (vErrors === null) {
                  vErrors = [err499];
                } else {
                  vErrors.push(err499);
                }
                errors++;
              }
            }
          } else {
            const err500 = { instancePath: instancePath + "/jobs/schedules", schemaPath: "#/properties/jobs/properties/schedules/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            if (vErrors === null) {
              vErrors = [err500];
            } else {
              vErrors.push(err500);
            }
            errors++;
          }
        }
        for (const key47 in data187) {
          if (pattern98.test(key47)) {
            const err501 = { instancePath: instancePath + "/jobs/" + key47.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/jobs/patternProperties/%5E(%3F!(%3F%3Alibrary%7Crunner%7Clongest_job_seconds%7Cschedules)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err501];
            } else {
              vErrors.push(err501);
            }
            errors++;
          }
        }
      } else {
        const err502 = { instancePath: instancePath + "/jobs", schemaPath: "#/properties/jobs/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err502];
        } else {
          vErrors.push(err502);
        }
        errors++;
      }
    }
    if (data.sign_in !== void 0) {
      let data199 = data.sign_in;
      if (data199 && typeof data199 == "object" && !Array.isArray(data199)) {
        if (data199.staff === void 0) {
          const err503 = { instancePath: instancePath + "/sign_in", schemaPath: "#/properties/sign_in/required", keyword: "required", params: { missingProperty: "staff" }, message: "must have required property 'staff'" };
          if (vErrors === null) {
            vErrors = [err503];
          } else {
            vErrors.push(err503);
          }
          errors++;
        }
        if (data199.outsiders === void 0) {
          const err504 = { instancePath: instancePath + "/sign_in", schemaPath: "#/properties/sign_in/required", keyword: "required", params: { missingProperty: "outsiders" }, message: "must have required property 'outsiders'" };
          if (vErrors === null) {
            vErrors = [err504];
          } else {
            vErrors.push(err504);
          }
          errors++;
        }
        for (const key48 in data199) {
          const _errs587 = errors;
          if (typeof key48 !== "string") {
            const err505 = { instancePath: instancePath + "/sign_in", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key48 };
            if (vErrors === null) {
              vErrors = [err505];
            } else {
              vErrors.push(err505);
            }
            errors++;
          }
          const _errs590 = errors;
          const _errs591 = errors;
          if (typeof key48 === "string") {
            if (!pattern4.test(key48)) {
              const err506 = {};
              if (vErrors === null) {
                vErrors = [err506];
              } else {
                vErrors.push(err506);
              }
              errors++;
            }
          }
          var valid315 = _errs591 === errors;
          if (valid315) {
            const err507 = { instancePath: instancePath + "/sign_in", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key48 };
            if (vErrors === null) {
              vErrors = [err507];
            } else {
              vErrors.push(err507);
            }
            errors++;
          } else {
            errors = _errs590;
            if (vErrors !== null) {
              if (_errs590) {
                vErrors.length = _errs590;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key48 === "string") {
            if (!pattern5.test(key48)) {
              const err508 = { instancePath: instancePath + "/sign_in", schemaPath: "#/properties/sign_in/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key48 };
              if (vErrors === null) {
                vErrors = [err508];
              } else {
                vErrors.push(err508);
              }
              errors++;
            }
          }
          var valid313 = _errs587 === errors;
          if (!valid313) {
            const err509 = { instancePath: instancePath + "/sign_in", schemaPath: "#/properties/sign_in/propertyNames", keyword: "propertyNames", params: { propertyName: key48 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err509];
            } else {
              vErrors.push(err509);
            }
            errors++;
          }
        }
        for (const key49 in data199) {
          if (!(key49 === "staff" || key49 === "outsiders" || key49 === "staff_provider" || key49 === "public_origin_env" || key49 === "configuration" || key49 === "secret_files" || key49 === "host_setup" || key49 === "email_link" || pattern112.test(key49))) {
            if (!validate21(data199[key49], { instancePath: instancePath + "/sign_in/" + key49.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data199, parentDataProperty: key49, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data199.staff !== void 0) {
          let data201 = data199.staff;
          const _errs595 = errors;
          let valid318 = false;
          const _errs596 = errors;
          if (data201 && typeof data201 == "object" && !Array.isArray(data201)) {
            if (data201.provider === void 0) {
              const err510 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/required", keyword: "required", params: { missingProperty: "provider" }, message: "must have required property 'provider'" };
              if (vErrors === null) {
                vErrors = [err510];
              } else {
                vErrors.push(err510);
              }
              errors++;
            }
            if (data201.directory === void 0) {
              const err511 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/required", keyword: "required", params: { missingProperty: "directory" }, message: "must have required property 'directory'" };
              if (vErrors === null) {
                vErrors = [err511];
              } else {
                vErrors.push(err511);
              }
              errors++;
            }
            if (data201.outside_refused_test === void 0) {
              const err512 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/required", keyword: "required", params: { missingProperty: "outside_refused_test" }, message: "must have required property 'outside_refused_test'" };
              if (vErrors === null) {
                vErrors = [err512];
              } else {
                vErrors.push(err512);
              }
              errors++;
            }
            for (const key50 in data201) {
              const _errs598 = errors;
              if (typeof key50 !== "string") {
                const err513 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key50 };
                if (vErrors === null) {
                  vErrors = [err513];
                } else {
                  vErrors.push(err513);
                }
                errors++;
              }
              const _errs601 = errors;
              const _errs602 = errors;
              if (typeof key50 === "string") {
                if (!pattern4.test(key50)) {
                  const err514 = {};
                  if (vErrors === null) {
                    vErrors = [err514];
                  } else {
                    vErrors.push(err514);
                  }
                  errors++;
                }
              }
              var valid321 = _errs602 === errors;
              if (valid321) {
                const err515 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key50 };
                if (vErrors === null) {
                  vErrors = [err515];
                } else {
                  vErrors.push(err515);
                }
                errors++;
              } else {
                errors = _errs601;
                if (vErrors !== null) {
                  if (_errs601) {
                    vErrors.length = _errs601;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key50 === "string") {
                if (!pattern5.test(key50)) {
                  const err516 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key50 };
                  if (vErrors === null) {
                    vErrors = [err516];
                  } else {
                    vErrors.push(err516);
                  }
                  errors++;
                }
              }
              var valid319 = _errs598 === errors;
              if (!valid319) {
                const err517 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/propertyNames", keyword: "propertyNames", params: { propertyName: key50 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err517];
                } else {
                  vErrors.push(err517);
                }
                errors++;
              }
            }
            for (const key51 in data201) {
              if (!(key51 === "provider" || key51 === "directory" || key51 === "outside_refused_test" || key51 === "redirect_path" || pattern115.test(key51))) {
                if (!validate21(data201[key51], { instancePath: instancePath + "/sign_in/staff/" + key51.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data201, parentDataProperty: key51, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data201.provider !== void 0) {
              let data203 = data201.provider;
              if (typeof data203 !== "string") {
                const err518 = { instancePath: instancePath + "/sign_in/staff/provider", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/properties/provider/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err518];
                } else {
                  vErrors.push(err518);
                }
                errors++;
              }
              if (!(data203 === "entra" || data203 === "google" || data203 === "oidc")) {
                const err519 = { instancePath: instancePath + "/sign_in/staff/provider", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/properties/provider/enum", keyword: "enum", params: { allowedValues: schema31.properties.sign_in.properties.staff.anyOf[0].properties.provider.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err519];
                } else {
                  vErrors.push(err519);
                }
                errors++;
              }
              if (typeof data203 !== "string") {
                const err520 = { instancePath: instancePath + "/sign_in/staff/provider", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err520];
                } else {
                  vErrors.push(err520);
                }
                errors++;
              }
              const _errs610 = errors;
              const _errs611 = errors;
              if (typeof data203 === "string") {
                if (!pattern4.test(data203)) {
                  const err521 = {};
                  if (vErrors === null) {
                    vErrors = [err521];
                  } else {
                    vErrors.push(err521);
                  }
                  errors++;
                }
              }
              var valid326 = _errs611 === errors;
              if (valid326) {
                const err522 = { instancePath: instancePath + "/sign_in/staff/provider", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err522];
                } else {
                  vErrors.push(err522);
                }
                errors++;
              } else {
                errors = _errs610;
                if (vErrors !== null) {
                  if (_errs610) {
                    vErrors.length = _errs610;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
            if (data201.directory !== void 0) {
              let data204 = data201.directory;
              if (typeof data204 !== "string") {
                const err523 = { instancePath: instancePath + "/sign_in/staff/directory", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err523];
                } else {
                  vErrors.push(err523);
                }
                errors++;
              }
              const _errs617 = errors;
              const _errs618 = errors;
              if (typeof data204 === "string") {
                if (!pattern4.test(data204)) {
                  const err524 = {};
                  if (vErrors === null) {
                    vErrors = [err524];
                  } else {
                    vErrors.push(err524);
                  }
                  errors++;
                }
              }
              var valid329 = _errs618 === errors;
              if (valid329) {
                const err525 = { instancePath: instancePath + "/sign_in/staff/directory", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err525];
                } else {
                  vErrors.push(err525);
                }
                errors++;
              } else {
                errors = _errs617;
                if (vErrors !== null) {
                  if (_errs617) {
                    vErrors.length = _errs617;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data204 === "string") {
                if (func2(data204) < 1) {
                  const err526 = { instancePath: instancePath + "/sign_in/staff/directory", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/properties/directory/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err526];
                  } else {
                    vErrors.push(err526);
                  }
                  errors++;
                }
              } else {
                const err527 = { instancePath: instancePath + "/sign_in/staff/directory", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/properties/directory/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err527];
                } else {
                  vErrors.push(err527);
                }
                errors++;
              }
            }
            if (data201.outside_refused_test !== void 0) {
              if (!validate25(data201.outside_refused_test, { instancePath: instancePath + "/sign_in/staff/outside_refused_test", parentData: data201, parentDataProperty: "outside_refused_test", rootData, dynamicAnchors })) {
                vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
                errors = vErrors.length;
              }
            }
            if (data201.redirect_path !== void 0) {
              let data206 = data201.redirect_path;
              if (typeof data206 !== "string") {
                const err528 = { instancePath: instancePath + "/sign_in/staff/redirect_path", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err528];
                } else {
                  vErrors.push(err528);
                }
                errors++;
              }
              const _errs625 = errors;
              const _errs626 = errors;
              if (typeof data206 === "string") {
                if (!pattern4.test(data206)) {
                  const err529 = {};
                  if (vErrors === null) {
                    vErrors = [err529];
                  } else {
                    vErrors.push(err529);
                  }
                  errors++;
                }
              }
              var valid332 = _errs626 === errors;
              if (valid332) {
                const err530 = { instancePath: instancePath + "/sign_in/staff/redirect_path", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err530];
                } else {
                  vErrors.push(err530);
                }
                errors++;
              } else {
                errors = _errs625;
                if (vErrors !== null) {
                  if (_errs625) {
                    vErrors.length = _errs625;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data206 === "string") {
                if (func2(data206) < 1) {
                  const err531 = { instancePath: instancePath + "/sign_in/staff/redirect_path", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/properties/redirect_path/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err531];
                  } else {
                    vErrors.push(err531);
                  }
                  errors++;
                }
                if (!pattern50.test(data206)) {
                  const err532 = { instancePath: instancePath + "/sign_in/staff/redirect_path", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/properties/redirect_path/pattern", keyword: "pattern", params: { pattern: "^/[^\\s?#]*$" }, message: 'must match pattern "^/[^\\s?#]*$"' };
                  if (vErrors === null) {
                    vErrors = [err532];
                  } else {
                    vErrors.push(err532);
                  }
                  errors++;
                }
              } else {
                const err533 = { instancePath: instancePath + "/sign_in/staff/redirect_path", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/properties/redirect_path/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err533];
                } else {
                  vErrors.push(err533);
                }
                errors++;
              }
            }
            for (const key52 in data201) {
              if (pattern115.test(key52)) {
                const err534 = { instancePath: instancePath + "/sign_in/staff/" + key52.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/patternProperties/%5E(%3F!(%3F%3Aprovider%7Cdirectory%7Coutside_refused_test%7Credirect_path)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err534];
                } else {
                  vErrors.push(err534);
                }
                errors++;
              }
            }
          } else {
            const err535 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err535];
            } else {
              vErrors.push(err535);
            }
            errors++;
          }
          var _valid16 = _errs596 === errors;
          valid318 = valid318 || _valid16;
          const _errs627 = errors;
          if (data201 !== null) {
            const err536 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            if (vErrors === null) {
              vErrors = [err536];
            } else {
              vErrors.push(err536);
            }
            errors++;
          }
          var _valid16 = _errs627 === errors;
          valid318 = valid318 || _valid16;
          if (!valid318) {
            const err537 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            if (vErrors === null) {
              vErrors = [err537];
            } else {
              vErrors.push(err537);
            }
            errors++;
          } else {
            errors = _errs595;
            if (vErrors !== null) {
              if (_errs595) {
                vErrors.length = _errs595;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (data199.outsiders !== void 0) {
          let data208 = data199.outsiders;
          if (typeof data208 !== "string") {
            const err538 = { instancePath: instancePath + "/sign_in/outsiders", schemaPath: "#/properties/sign_in/properties/outsiders/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err538];
            } else {
              vErrors.push(err538);
            }
            errors++;
          }
          if (!(data208 === "email-link" || data208 === "none")) {
            const err539 = { instancePath: instancePath + "/sign_in/outsiders", schemaPath: "#/properties/sign_in/properties/outsiders/enum", keyword: "enum", params: { allowedValues: schema31.properties.sign_in.properties.outsiders.enum }, message: "must be equal to one of the allowed values" };
            if (vErrors === null) {
              vErrors = [err539];
            } else {
              vErrors.push(err539);
            }
            errors++;
          }
          if (typeof data208 !== "string") {
            const err540 = { instancePath: instancePath + "/sign_in/outsiders", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err540];
            } else {
              vErrors.push(err540);
            }
            errors++;
          }
          const _errs634 = errors;
          const _errs635 = errors;
          if (typeof data208 === "string") {
            if (!pattern4.test(data208)) {
              const err541 = {};
              if (vErrors === null) {
                vErrors = [err541];
              } else {
                vErrors.push(err541);
              }
              errors++;
            }
          }
          var valid336 = _errs635 === errors;
          if (valid336) {
            const err542 = { instancePath: instancePath + "/sign_in/outsiders", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err542];
            } else {
              vErrors.push(err542);
            }
            errors++;
          } else {
            errors = _errs634;
            if (vErrors !== null) {
              if (_errs634) {
                vErrors.length = _errs634;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (data199.staff_provider !== void 0) {
          let data209 = data199.staff_provider;
          if (!(data209 === "none" || data209 === "microsoft" || data209 === "google" || data209 === "oidc")) {
            const err543 = { instancePath: instancePath + "/sign_in/staff_provider", schemaPath: "#/properties/sign_in/properties/staff_provider/enum", keyword: "enum", params: { allowedValues: schema31.properties.sign_in.properties.staff_provider.enum }, message: "must be equal to one of the allowed values" };
            if (vErrors === null) {
              vErrors = [err543];
            } else {
              vErrors.push(err543);
            }
            errors++;
          }
        }
        if (data199.public_origin_env !== void 0) {
          let data210 = data199.public_origin_env;
          if (typeof data210 !== "string") {
            const err544 = { instancePath: instancePath + "/sign_in/public_origin_env", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err544];
            } else {
              vErrors.push(err544);
            }
            errors++;
          }
          const _errs642 = errors;
          const _errs643 = errors;
          if (typeof data210 === "string") {
            if (!pattern4.test(data210)) {
              const err545 = {};
              if (vErrors === null) {
                vErrors = [err545];
              } else {
                vErrors.push(err545);
              }
              errors++;
            }
          }
          var valid339 = _errs643 === errors;
          if (valid339) {
            const err546 = { instancePath: instancePath + "/sign_in/public_origin_env", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err546];
            } else {
              vErrors.push(err546);
            }
            errors++;
          } else {
            errors = _errs642;
            if (vErrors !== null) {
              if (_errs642) {
                vErrors.length = _errs642;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data210 === "string") {
            if (!pattern53.test(data210)) {
              const err547 = { instancePath: instancePath + "/sign_in/public_origin_env", schemaPath: "#/properties/sign_in/properties/public_origin_env/pattern", keyword: "pattern", params: { pattern: "^[A-Z][A-Z0-9_]*$" }, message: 'must match pattern "^[A-Z][A-Z0-9_]*$"' };
              if (vErrors === null) {
                vErrors = [err547];
              } else {
                vErrors.push(err547);
              }
              errors++;
            }
          } else {
            const err548 = { instancePath: instancePath + "/sign_in/public_origin_env", schemaPath: "#/properties/sign_in/properties/public_origin_env/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err548];
            } else {
              vErrors.push(err548);
            }
            errors++;
          }
        }
        if (data199.configuration !== void 0) {
          let data211 = data199.configuration;
          if (data211 && typeof data211 == "object" && !Array.isArray(data211)) {
            if (Object.keys(data211).length < 1) {
              const err549 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/properties/sign_in/properties/configuration/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
              if (vErrors === null) {
                vErrors = [err549];
              } else {
                vErrors.push(err549);
              }
              errors++;
            }
            for (const key53 in data211) {
              const _errs646 = errors;
              if (typeof key53 !== "string") {
                const err550 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key53 };
                if (vErrors === null) {
                  vErrors = [err550];
                } else {
                  vErrors.push(err550);
                }
                errors++;
              }
              const _errs651 = errors;
              const _errs652 = errors;
              if (typeof key53 === "string") {
                if (!pattern4.test(key53)) {
                  const err551 = {};
                  if (vErrors === null) {
                    vErrors = [err551];
                  } else {
                    vErrors.push(err551);
                  }
                  errors++;
                }
              }
              var valid343 = _errs652 === errors;
              if (valid343) {
                const err552 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key53 };
                if (vErrors === null) {
                  vErrors = [err552];
                } else {
                  vErrors.push(err552);
                }
                errors++;
              } else {
                errors = _errs651;
                if (vErrors !== null) {
                  if (_errs651) {
                    vErrors.length = _errs651;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key53 === "string") {
                if (!pattern125.test(key53)) {
                  const err553 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/properties/sign_in/properties/configuration/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[A-Z][A-Z0-9_]{0,63}$" }, message: 'must match pattern "^[A-Z][A-Z0-9_]{0,63}$"', propertyName: key53 };
                  if (vErrors === null) {
                    vErrors = [err553];
                  } else {
                    vErrors.push(err553);
                  }
                  errors++;
                }
              } else {
                const err554 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/properties/sign_in/properties/configuration/propertyNames/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key53 };
                if (vErrors === null) {
                  vErrors = [err554];
                } else {
                  vErrors.push(err554);
                }
                errors++;
              }
              var valid340 = _errs646 === errors;
              if (!valid340) {
                const err555 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/properties/sign_in/properties/configuration/propertyNames", keyword: "propertyNames", params: { propertyName: key53 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err555];
                } else {
                  vErrors.push(err555);
                }
                errors++;
              }
            }
            for (const key54 in data211) {
              let data212 = data211[key54];
              if (typeof data212 !== "string") {
                const err556 = { instancePath: instancePath + "/sign_in/configuration/" + key54.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err556];
                } else {
                  vErrors.push(err556);
                }
                errors++;
              }
              const _errs659 = errors;
              const _errs660 = errors;
              if (typeof data212 === "string") {
                if (!pattern4.test(data212)) {
                  const err557 = {};
                  if (vErrors === null) {
                    vErrors = [err557];
                  } else {
                    vErrors.push(err557);
                  }
                  errors++;
                }
              }
              var valid347 = _errs660 === errors;
              if (valid347) {
                const err558 = { instancePath: instancePath + "/sign_in/configuration/" + key54.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err558];
                } else {
                  vErrors.push(err558);
                }
                errors++;
              } else {
                errors = _errs659;
                if (vErrors !== null) {
                  if (_errs659) {
                    vErrors.length = _errs659;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data212 === "string") {
                if (func2(data212) < 1) {
                  const err559 = { instancePath: instancePath + "/sign_in/configuration/" + key54.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/configuration/additionalProperties/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err559];
                  } else {
                    vErrors.push(err559);
                  }
                  errors++;
                }
              } else {
                const err560 = { instancePath: instancePath + "/sign_in/configuration/" + key54.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/configuration/additionalProperties/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err560];
                } else {
                  vErrors.push(err560);
                }
                errors++;
              }
            }
          } else {
            const err561 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/properties/sign_in/properties/configuration/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err561];
            } else {
              vErrors.push(err561);
            }
            errors++;
          }
        }
        if (data199.secret_files !== void 0) {
          let data213 = data199.secret_files;
          if (Array.isArray(data213)) {
            if (data213.length < 1) {
              const err562 = { instancePath: instancePath + "/sign_in/secret_files", schemaPath: "#/properties/sign_in/properties/secret_files/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
              if (vErrors === null) {
                vErrors = [err562];
              } else {
                vErrors.push(err562);
              }
              errors++;
            }
            const len33 = data213.length;
            for (let i36 = 0; i36 < len33; i36++) {
              let data214 = data213[i36];
              if (data214 && typeof data214 == "object" && !Array.isArray(data214)) {
                if (data214.name === void 0) {
                  const err563 = { instancePath: instancePath + "/sign_in/secret_files/" + i36, schemaPath: "#/properties/sign_in/properties/secret_files/items/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                  if (vErrors === null) {
                    vErrors = [err563];
                  } else {
                    vErrors.push(err563);
                  }
                  errors++;
                }
                if (data214.required_when === void 0) {
                  const err564 = { instancePath: instancePath + "/sign_in/secret_files/" + i36, schemaPath: "#/properties/sign_in/properties/secret_files/items/required", keyword: "required", params: { missingProperty: "required_when" }, message: "must have required property 'required_when'" };
                  if (vErrors === null) {
                    vErrors = [err564];
                  } else {
                    vErrors.push(err564);
                  }
                  errors++;
                }
                if (data214.description === void 0) {
                  const err565 = { instancePath: instancePath + "/sign_in/secret_files/" + i36, schemaPath: "#/properties/sign_in/properties/secret_files/items/required", keyword: "required", params: { missingProperty: "description" }, message: "must have required property 'description'" };
                  if (vErrors === null) {
                    vErrors = [err565];
                  } else {
                    vErrors.push(err565);
                  }
                  errors++;
                }
                for (const key55 in data214) {
                  if (!(key55 === "name" || key55 === "required_when" || key55 === "description" || pattern127.test(key55))) {
                    const err566 = { instancePath: instancePath + "/sign_in/secret_files/" + i36, schemaPath: "#/properties/sign_in/properties/secret_files/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key55 }, message: "must NOT have additional properties" };
                    if (vErrors === null) {
                      vErrors = [err566];
                    } else {
                      vErrors.push(err566);
                    }
                    errors++;
                  }
                }
                if (data214.name !== void 0) {
                  let data215 = data214.name;
                  if (typeof data215 !== "string") {
                    const err567 = { instancePath: instancePath + "/sign_in/secret_files/" + i36 + "/name", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err567];
                    } else {
                      vErrors.push(err567);
                    }
                    errors++;
                  }
                  const _errs671 = errors;
                  const _errs672 = errors;
                  if (typeof data215 === "string") {
                    if (!pattern4.test(data215)) {
                      const err568 = {};
                      if (vErrors === null) {
                        vErrors = [err568];
                      } else {
                        vErrors.push(err568);
                      }
                      errors++;
                    }
                  }
                  var valid353 = _errs672 === errors;
                  if (valid353) {
                    const err569 = { instancePath: instancePath + "/sign_in/secret_files/" + i36 + "/name", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err569];
                    } else {
                      vErrors.push(err569);
                    }
                    errors++;
                  } else {
                    errors = _errs671;
                    if (vErrors !== null) {
                      if (_errs671) {
                        vErrors.length = _errs671;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data215 === "string") {
                    if (!pattern53.test(data215)) {
                      const err570 = { instancePath: instancePath + "/sign_in/secret_files/" + i36 + "/name", schemaPath: "#/properties/sign_in/properties/secret_files/items/properties/name/pattern", keyword: "pattern", params: { pattern: "^[A-Z][A-Z0-9_]*$" }, message: 'must match pattern "^[A-Z][A-Z0-9_]*$"' };
                      if (vErrors === null) {
                        vErrors = [err570];
                      } else {
                        vErrors.push(err570);
                      }
                      errors++;
                    }
                  } else {
                    const err571 = { instancePath: instancePath + "/sign_in/secret_files/" + i36 + "/name", schemaPath: "#/properties/sign_in/properties/secret_files/items/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err571];
                    } else {
                      vErrors.push(err571);
                    }
                    errors++;
                  }
                }
                if (data214.required_when !== void 0) {
                  let data216 = data214.required_when;
                  if (!(data216 === "always" || data216 === "staff" || data216 === "smtp-auth")) {
                    const err572 = { instancePath: instancePath + "/sign_in/secret_files/" + i36 + "/required_when", schemaPath: "#/properties/sign_in/properties/secret_files/items/properties/required_when/enum", keyword: "enum", params: { allowedValues: schema31.properties.sign_in.properties.secret_files.items.properties.required_when.enum }, message: "must be equal to one of the allowed values" };
                    if (vErrors === null) {
                      vErrors = [err572];
                    } else {
                      vErrors.push(err572);
                    }
                    errors++;
                  }
                }
                if (data214.description !== void 0) {
                  let data217 = data214.description;
                  if (typeof data217 !== "string") {
                    const err573 = { instancePath: instancePath + "/sign_in/secret_files/" + i36 + "/description", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err573];
                    } else {
                      vErrors.push(err573);
                    }
                    errors++;
                  }
                  const _errs679 = errors;
                  const _errs680 = errors;
                  if (typeof data217 === "string") {
                    if (!pattern4.test(data217)) {
                      const err574 = {};
                      if (vErrors === null) {
                        vErrors = [err574];
                      } else {
                        vErrors.push(err574);
                      }
                      errors++;
                    }
                  }
                  var valid356 = _errs680 === errors;
                  if (valid356) {
                    const err575 = { instancePath: instancePath + "/sign_in/secret_files/" + i36 + "/description", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err575];
                    } else {
                      vErrors.push(err575);
                    }
                    errors++;
                  } else {
                    errors = _errs679;
                    if (vErrors !== null) {
                      if (_errs679) {
                        vErrors.length = _errs679;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data217 === "string") {
                    if (func2(data217) < 1) {
                      const err576 = { instancePath: instancePath + "/sign_in/secret_files/" + i36 + "/description", schemaPath: "#/properties/sign_in/properties/secret_files/items/properties/description/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                      if (vErrors === null) {
                        vErrors = [err576];
                      } else {
                        vErrors.push(err576);
                      }
                      errors++;
                    }
                  } else {
                    const err577 = { instancePath: instancePath + "/sign_in/secret_files/" + i36 + "/description", schemaPath: "#/properties/sign_in/properties/secret_files/items/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err577];
                    } else {
                      vErrors.push(err577);
                    }
                    errors++;
                  }
                }
                for (const key56 in data214) {
                  if (pattern127.test(key56)) {
                    const err578 = { instancePath: instancePath + "/sign_in/secret_files/" + i36 + "/" + key56.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/secret_files/items/patternProperties/%5E(%3F!(%3F%3Aname%7Crequired_when%7Cdescription)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                    if (vErrors === null) {
                      vErrors = [err578];
                    } else {
                      vErrors.push(err578);
                    }
                    errors++;
                  }
                }
              } else {
                const err579 = { instancePath: instancePath + "/sign_in/secret_files/" + i36, schemaPath: "#/properties/sign_in/properties/secret_files/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                if (vErrors === null) {
                  vErrors = [err579];
                } else {
                  vErrors.push(err579);
                }
                errors++;
              }
            }
            let i37 = data213.length;
            let j3;
            if (i37 > 1) {
              outer0: for (; i37--; ) {
                for (j3 = i37; j3--; ) {
                  if (func0(data213[i37], data213[j3])) {
                    const err580 = { instancePath: instancePath + "/sign_in/secret_files", schemaPath: "#/properties/sign_in/properties/secret_files/uniqueItems", keyword: "uniqueItems", params: { i: i37, j: j3 }, message: "must NOT have duplicate items (items ## " + j3 + " and " + i37 + " are identical)" };
                    if (vErrors === null) {
                      vErrors = [err580];
                    } else {
                      vErrors.push(err580);
                    }
                    errors++;
                    break outer0;
                  }
                }
              }
            }
          } else {
            const err581 = { instancePath: instancePath + "/sign_in/secret_files", schemaPath: "#/properties/sign_in/properties/secret_files/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            if (vErrors === null) {
              vErrors = [err581];
            } else {
              vErrors.push(err581);
            }
            errors++;
          }
        }
        if (data199.host_setup !== void 0) {
          let data219 = data199.host_setup;
          if (data219 && typeof data219 == "object" && !Array.isArray(data219)) {
            if (data219.owner === void 0) {
              const err582 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/required", keyword: "required", params: { missingProperty: "owner" }, message: "must have required property 'owner'" };
              if (vErrors === null) {
                vErrors = [err582];
              } else {
                vErrors.push(err582);
              }
              errors++;
            }
            if (data219.request === void 0) {
              const err583 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/required", keyword: "required", params: { missingProperty: "request" }, message: "must have required property 'request'" };
              if (vErrors === null) {
                vErrors = [err583];
              } else {
                vErrors.push(err583);
              }
              errors++;
            }
            if (data219.microsoft === void 0) {
              const err584 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/required", keyword: "required", params: { missingProperty: "microsoft" }, message: "must have required property 'microsoft'" };
              if (vErrors === null) {
                vErrors = [err584];
              } else {
                vErrors.push(err584);
              }
              errors++;
            }
            if (data219.google === void 0) {
              const err585 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/required", keyword: "required", params: { missingProperty: "google" }, message: "must have required property 'google'" };
              if (vErrors === null) {
                vErrors = [err585];
              } else {
                vErrors.push(err585);
              }
              errors++;
            }
            if (data219.callbacks === void 0) {
              const err586 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/required", keyword: "required", params: { missingProperty: "callbacks" }, message: "must have required property 'callbacks'" };
              if (vErrors === null) {
                vErrors = [err586];
              } else {
                vErrors.push(err586);
              }
              errors++;
            }
            for (const key57 in data219) {
              const _errs683 = errors;
              if (typeof key57 !== "string") {
                const err587 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key57 };
                if (vErrors === null) {
                  vErrors = [err587];
                } else {
                  vErrors.push(err587);
                }
                errors++;
              }
              const _errs686 = errors;
              const _errs687 = errors;
              if (typeof key57 === "string") {
                if (!pattern4.test(key57)) {
                  const err588 = {};
                  if (vErrors === null) {
                    vErrors = [err588];
                  } else {
                    vErrors.push(err588);
                  }
                  errors++;
                }
              }
              var valid361 = _errs687 === errors;
              if (valid361) {
                const err589 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key57 };
                if (vErrors === null) {
                  vErrors = [err589];
                } else {
                  vErrors.push(err589);
                }
                errors++;
              } else {
                errors = _errs686;
                if (vErrors !== null) {
                  if (_errs686) {
                    vErrors.length = _errs686;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key57 === "string") {
                if (!pattern5.test(key57)) {
                  const err590 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key57 };
                  if (vErrors === null) {
                    vErrors = [err590];
                  } else {
                    vErrors.push(err590);
                  }
                  errors++;
                }
              }
              var valid359 = _errs683 === errors;
              if (!valid359) {
                const err591 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/propertyNames", keyword: "propertyNames", params: { propertyName: key57 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err591];
                } else {
                  vErrors.push(err591);
                }
                errors++;
              }
            }
            for (const key58 in data219) {
              if (!(key58 === "owner" || key58 === "request" || key58 === "microsoft" || key58 === "google" || key58 === "callbacks" || pattern134.test(key58))) {
                if (!validate21(data219[key58], { instancePath: instancePath + "/sign_in/host_setup/" + key58.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data219, parentDataProperty: key58, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data219.owner !== void 0) {
              let data221 = data219.owner;
              if (typeof data221 !== "string") {
                const err592 = { instancePath: instancePath + "/sign_in/host_setup/owner", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err592];
                } else {
                  vErrors.push(err592);
                }
                errors++;
              }
              const _errs695 = errors;
              const _errs696 = errors;
              if (typeof data221 === "string") {
                if (!pattern4.test(data221)) {
                  const err593 = {};
                  if (vErrors === null) {
                    vErrors = [err593];
                  } else {
                    vErrors.push(err593);
                  }
                  errors++;
                }
              }
              var valid366 = _errs696 === errors;
              if (valid366) {
                const err594 = { instancePath: instancePath + "/sign_in/host_setup/owner", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err594];
                } else {
                  vErrors.push(err594);
                }
                errors++;
              } else {
                errors = _errs695;
                if (vErrors !== null) {
                  if (_errs695) {
                    vErrors.length = _errs695;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data221 === "string") {
                if (func2(data221) < 1) {
                  const err595 = { instancePath: instancePath + "/sign_in/host_setup/owner", schemaPath: "#/properties/sign_in/properties/host_setup/properties/owner/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err595];
                  } else {
                    vErrors.push(err595);
                  }
                  errors++;
                }
              } else {
                const err596 = { instancePath: instancePath + "/sign_in/host_setup/owner", schemaPath: "#/properties/sign_in/properties/host_setup/properties/owner/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err596];
                } else {
                  vErrors.push(err596);
                }
                errors++;
              }
            }
            if (data219.request !== void 0) {
              let data222 = data219.request;
              if (typeof data222 !== "string") {
                const err597 = { instancePath: instancePath + "/sign_in/host_setup/request", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err597];
                } else {
                  vErrors.push(err597);
                }
                errors++;
              }
              const _errs702 = errors;
              const _errs703 = errors;
              if (typeof data222 === "string") {
                if (!pattern4.test(data222)) {
                  const err598 = {};
                  if (vErrors === null) {
                    vErrors = [err598];
                  } else {
                    vErrors.push(err598);
                  }
                  errors++;
                }
              }
              var valid369 = _errs703 === errors;
              if (valid369) {
                const err599 = { instancePath: instancePath + "/sign_in/host_setup/request", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err599];
                } else {
                  vErrors.push(err599);
                }
                errors++;
              } else {
                errors = _errs702;
                if (vErrors !== null) {
                  if (_errs702) {
                    vErrors.length = _errs702;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data222 === "string") {
                if (func2(data222) < 1) {
                  const err600 = { instancePath: instancePath + "/sign_in/host_setup/request", schemaPath: "#/properties/sign_in/properties/host_setup/properties/request/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err600];
                  } else {
                    vErrors.push(err600);
                  }
                  errors++;
                }
              } else {
                const err601 = { instancePath: instancePath + "/sign_in/host_setup/request", schemaPath: "#/properties/sign_in/properties/host_setup/properties/request/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err601];
                } else {
                  vErrors.push(err601);
                }
                errors++;
              }
            }
            if (data219.microsoft !== void 0) {
              let data223 = data219.microsoft;
              if (typeof data223 !== "string") {
                const err602 = { instancePath: instancePath + "/sign_in/host_setup/microsoft", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err602];
                } else {
                  vErrors.push(err602);
                }
                errors++;
              }
              const _errs709 = errors;
              const _errs710 = errors;
              if (typeof data223 === "string") {
                if (!pattern4.test(data223)) {
                  const err603 = {};
                  if (vErrors === null) {
                    vErrors = [err603];
                  } else {
                    vErrors.push(err603);
                  }
                  errors++;
                }
              }
              var valid372 = _errs710 === errors;
              if (valid372) {
                const err604 = { instancePath: instancePath + "/sign_in/host_setup/microsoft", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err604];
                } else {
                  vErrors.push(err604);
                }
                errors++;
              } else {
                errors = _errs709;
                if (vErrors !== null) {
                  if (_errs709) {
                    vErrors.length = _errs709;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data223 === "string") {
                if (func2(data223) < 1) {
                  const err605 = { instancePath: instancePath + "/sign_in/host_setup/microsoft", schemaPath: "#/properties/sign_in/properties/host_setup/properties/microsoft/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err605];
                  } else {
                    vErrors.push(err605);
                  }
                  errors++;
                }
              } else {
                const err606 = { instancePath: instancePath + "/sign_in/host_setup/microsoft", schemaPath: "#/properties/sign_in/properties/host_setup/properties/microsoft/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err606];
                } else {
                  vErrors.push(err606);
                }
                errors++;
              }
            }
            if (data219.google !== void 0) {
              let data224 = data219.google;
              if (typeof data224 !== "string") {
                const err607 = { instancePath: instancePath + "/sign_in/host_setup/google", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err607];
                } else {
                  vErrors.push(err607);
                }
                errors++;
              }
              const _errs716 = errors;
              const _errs717 = errors;
              if (typeof data224 === "string") {
                if (!pattern4.test(data224)) {
                  const err608 = {};
                  if (vErrors === null) {
                    vErrors = [err608];
                  } else {
                    vErrors.push(err608);
                  }
                  errors++;
                }
              }
              var valid375 = _errs717 === errors;
              if (valid375) {
                const err609 = { instancePath: instancePath + "/sign_in/host_setup/google", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err609];
                } else {
                  vErrors.push(err609);
                }
                errors++;
              } else {
                errors = _errs716;
                if (vErrors !== null) {
                  if (_errs716) {
                    vErrors.length = _errs716;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data224 === "string") {
                if (func2(data224) < 1) {
                  const err610 = { instancePath: instancePath + "/sign_in/host_setup/google", schemaPath: "#/properties/sign_in/properties/host_setup/properties/google/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err610];
                  } else {
                    vErrors.push(err610);
                  }
                  errors++;
                }
              } else {
                const err611 = { instancePath: instancePath + "/sign_in/host_setup/google", schemaPath: "#/properties/sign_in/properties/host_setup/properties/google/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err611];
                } else {
                  vErrors.push(err611);
                }
                errors++;
              }
            }
            if (data219.callbacks !== void 0) {
              let data225 = data219.callbacks;
              if (data225 && typeof data225 == "object" && !Array.isArray(data225)) {
                if (Object.keys(data225).length < 1) {
                  const err612 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
                  if (vErrors === null) {
                    vErrors = [err612];
                  } else {
                    vErrors.push(err612);
                  }
                  errors++;
                }
                if (data225.microsoft === void 0) {
                  const err613 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/required", keyword: "required", params: { missingProperty: "microsoft" }, message: "must have required property 'microsoft'" };
                  if (vErrors === null) {
                    vErrors = [err613];
                  } else {
                    vErrors.push(err613);
                  }
                  errors++;
                }
                if (data225.google === void 0) {
                  const err614 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/required", keyword: "required", params: { missingProperty: "google" }, message: "must have required property 'google'" };
                  if (vErrors === null) {
                    vErrors = [err614];
                  } else {
                    vErrors.push(err614);
                  }
                  errors++;
                }
                for (const key59 in data225) {
                  const _errs720 = errors;
                  if (typeof key59 !== "string") {
                    const err615 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key59 };
                    if (vErrors === null) {
                      vErrors = [err615];
                    } else {
                      vErrors.push(err615);
                    }
                    errors++;
                  }
                  const _errs723 = errors;
                  const _errs724 = errors;
                  if (typeof key59 === "string") {
                    if (!pattern4.test(key59)) {
                      const err616 = {};
                      if (vErrors === null) {
                        vErrors = [err616];
                      } else {
                        vErrors.push(err616);
                      }
                      errors++;
                    }
                  }
                  var valid378 = _errs724 === errors;
                  if (valid378) {
                    const err617 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key59 };
                    if (vErrors === null) {
                      vErrors = [err617];
                    } else {
                      vErrors.push(err617);
                    }
                    errors++;
                  } else {
                    errors = _errs723;
                    if (vErrors !== null) {
                      if (_errs723) {
                        vErrors.length = _errs723;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof key59 === "string") {
                    if (!pattern5.test(key59)) {
                      const err618 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key59 };
                      if (vErrors === null) {
                        vErrors = [err618];
                      } else {
                        vErrors.push(err618);
                      }
                      errors++;
                    }
                  }
                  var valid376 = _errs720 === errors;
                  if (!valid376) {
                    const err619 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/propertyNames", keyword: "propertyNames", params: { propertyName: key59 }, message: "property name must be valid" };
                    if (vErrors === null) {
                      vErrors = [err619];
                    } else {
                      vErrors.push(err619);
                    }
                    errors++;
                  }
                }
                for (const key60 in data225) {
                  if (!(key60 === "microsoft" || key60 === "google" || pattern141.test(key60))) {
                    let data226 = data225[key60];
                    if (typeof data226 !== "string") {
                      const err620 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/" + key60.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err620];
                      } else {
                        vErrors.push(err620);
                      }
                      errors++;
                    }
                    const _errs731 = errors;
                    const _errs732 = errors;
                    if (typeof data226 === "string") {
                      if (!pattern4.test(data226)) {
                        const err621 = {};
                        if (vErrors === null) {
                          vErrors = [err621];
                        } else {
                          vErrors.push(err621);
                        }
                        errors++;
                      }
                    }
                    var valid382 = _errs732 === errors;
                    if (valid382) {
                      const err622 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/" + key60.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                      if (vErrors === null) {
                        vErrors = [err622];
                      } else {
                        vErrors.push(err622);
                      }
                      errors++;
                    } else {
                      errors = _errs731;
                      if (vErrors !== null) {
                        if (_errs731) {
                          vErrors.length = _errs731;
                        } else {
                          vErrors = null;
                        }
                      }
                    }
                    if (typeof data226 === "string") {
                      if (!pattern50.test(data226)) {
                        const err623 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/" + key60.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/additionalProperties/pattern", keyword: "pattern", params: { pattern: "^/[^\\s?#]*$" }, message: 'must match pattern "^/[^\\s?#]*$"' };
                        if (vErrors === null) {
                          vErrors = [err623];
                        } else {
                          vErrors.push(err623);
                        }
                        errors++;
                      }
                    } else {
                      const err624 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/" + key60.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/additionalProperties/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err624];
                      } else {
                        vErrors.push(err624);
                      }
                      errors++;
                    }
                  }
                }
                if (data225.microsoft !== void 0) {
                  let data227 = data225.microsoft;
                  if (typeof data227 !== "string") {
                    const err625 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/microsoft", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err625];
                    } else {
                      vErrors.push(err625);
                    }
                    errors++;
                  }
                  const _errs738 = errors;
                  const _errs739 = errors;
                  if (typeof data227 === "string") {
                    if (!pattern4.test(data227)) {
                      const err626 = {};
                      if (vErrors === null) {
                        vErrors = [err626];
                      } else {
                        vErrors.push(err626);
                      }
                      errors++;
                    }
                  }
                  var valid386 = _errs739 === errors;
                  if (valid386) {
                    const err627 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/microsoft", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err627];
                    } else {
                      vErrors.push(err627);
                    }
                    errors++;
                  } else {
                    errors = _errs738;
                    if (vErrors !== null) {
                      if (_errs738) {
                        vErrors.length = _errs738;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data227 === "string") {
                    if (!pattern50.test(data227)) {
                      const err628 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/microsoft", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/properties/microsoft/pattern", keyword: "pattern", params: { pattern: "^/[^\\s?#]*$" }, message: 'must match pattern "^/[^\\s?#]*$"' };
                      if (vErrors === null) {
                        vErrors = [err628];
                      } else {
                        vErrors.push(err628);
                      }
                      errors++;
                    }
                  } else {
                    const err629 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/microsoft", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/properties/microsoft/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err629];
                    } else {
                      vErrors.push(err629);
                    }
                    errors++;
                  }
                }
                if (data225.google !== void 0) {
                  let data228 = data225.google;
                  if (typeof data228 !== "string") {
                    const err630 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/google", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err630];
                    } else {
                      vErrors.push(err630);
                    }
                    errors++;
                  }
                  const _errs745 = errors;
                  const _errs746 = errors;
                  if (typeof data228 === "string") {
                    if (!pattern4.test(data228)) {
                      const err631 = {};
                      if (vErrors === null) {
                        vErrors = [err631];
                      } else {
                        vErrors.push(err631);
                      }
                      errors++;
                    }
                  }
                  var valid389 = _errs746 === errors;
                  if (valid389) {
                    const err632 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/google", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err632];
                    } else {
                      vErrors.push(err632);
                    }
                    errors++;
                  } else {
                    errors = _errs745;
                    if (vErrors !== null) {
                      if (_errs745) {
                        vErrors.length = _errs745;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data228 === "string") {
                    if (!pattern50.test(data228)) {
                      const err633 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/google", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/properties/google/pattern", keyword: "pattern", params: { pattern: "^/[^\\s?#]*$" }, message: 'must match pattern "^/[^\\s?#]*$"' };
                      if (vErrors === null) {
                        vErrors = [err633];
                      } else {
                        vErrors.push(err633);
                      }
                      errors++;
                    }
                  } else {
                    const err634 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/google", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/properties/google/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err634];
                    } else {
                      vErrors.push(err634);
                    }
                    errors++;
                  }
                }
                for (const key61 in data225) {
                  if (pattern141.test(key61)) {
                    const err635 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/" + key61.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/patternProperties/%5E(%3F!(%3F%3Amicrosoft%7Cgoogle)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                    if (vErrors === null) {
                      vErrors = [err635];
                    } else {
                      vErrors.push(err635);
                    }
                    errors++;
                  }
                }
              } else {
                const err636 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                if (vErrors === null) {
                  vErrors = [err636];
                } else {
                  vErrors.push(err636);
                }
                errors++;
              }
            }
            for (const key62 in data219) {
              if (pattern134.test(key62)) {
                const err637 = { instancePath: instancePath + "/sign_in/host_setup/" + key62.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/host_setup/patternProperties/%5E(%3F!(%3F%3Aowner%7Crequest%7Cmicrosoft%7Cgoogle%7Ccallbacks)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err637];
                } else {
                  vErrors.push(err637);
                }
                errors++;
              }
            }
          } else {
            const err638 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err638];
            } else {
              vErrors.push(err638);
            }
            errors++;
          }
        }
        if (data199.email_link !== void 0) {
          let data231 = data199.email_link;
          if (data231 && typeof data231 == "object" && !Array.isArray(data231)) {
            if (data231.verification_path === void 0) {
              const err639 = { instancePath: instancePath + "/sign_in/email_link", schemaPath: "#/properties/sign_in/properties/email_link/required", keyword: "required", params: { missingProperty: "verification_path" }, message: "must have required property 'verification_path'" };
              if (vErrors === null) {
                vErrors = [err639];
              } else {
                vErrors.push(err639);
              }
              errors++;
            }
            if (data231.requires === void 0) {
              const err640 = { instancePath: instancePath + "/sign_in/email_link", schemaPath: "#/properties/sign_in/properties/email_link/required", keyword: "required", params: { missingProperty: "requires" }, message: "must have required property 'requires'" };
              if (vErrors === null) {
                vErrors = [err640];
              } else {
                vErrors.push(err640);
              }
              errors++;
            }
            for (const key63 in data231) {
              const _errs749 = errors;
              if (typeof key63 !== "string") {
                const err641 = { instancePath: instancePath + "/sign_in/email_link", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key63 };
                if (vErrors === null) {
                  vErrors = [err641];
                } else {
                  vErrors.push(err641);
                }
                errors++;
              }
              const _errs752 = errors;
              const _errs753 = errors;
              if (typeof key63 === "string") {
                if (!pattern4.test(key63)) {
                  const err642 = {};
                  if (vErrors === null) {
                    vErrors = [err642];
                  } else {
                    vErrors.push(err642);
                  }
                  errors++;
                }
              }
              var valid394 = _errs753 === errors;
              if (valid394) {
                const err643 = { instancePath: instancePath + "/sign_in/email_link", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key63 };
                if (vErrors === null) {
                  vErrors = [err643];
                } else {
                  vErrors.push(err643);
                }
                errors++;
              } else {
                errors = _errs752;
                if (vErrors !== null) {
                  if (_errs752) {
                    vErrors.length = _errs752;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key63 === "string") {
                if (!pattern5.test(key63)) {
                  const err644 = { instancePath: instancePath + "/sign_in/email_link", schemaPath: "#/properties/sign_in/properties/email_link/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key63 };
                  if (vErrors === null) {
                    vErrors = [err644];
                  } else {
                    vErrors.push(err644);
                  }
                  errors++;
                }
              }
              var valid392 = _errs749 === errors;
              if (!valid392) {
                const err645 = { instancePath: instancePath + "/sign_in/email_link", schemaPath: "#/properties/sign_in/properties/email_link/propertyNames", keyword: "propertyNames", params: { propertyName: key63 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err645];
                } else {
                  vErrors.push(err645);
                }
                errors++;
              }
            }
            for (const key64 in data231) {
              if (!(key64 === "verification_path" || key64 === "requires" || pattern152.test(key64))) {
                if (!validate21(data231[key64], { instancePath: instancePath + "/sign_in/email_link/" + key64.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data231, parentDataProperty: key64, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data231.verification_path !== void 0) {
              let data233 = data231.verification_path;
              if (typeof data233 !== "string") {
                const err646 = { instancePath: instancePath + "/sign_in/email_link/verification_path", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err646];
                } else {
                  vErrors.push(err646);
                }
                errors++;
              }
              const _errs761 = errors;
              const _errs762 = errors;
              if (typeof data233 === "string") {
                if (!pattern4.test(data233)) {
                  const err647 = {};
                  if (vErrors === null) {
                    vErrors = [err647];
                  } else {
                    vErrors.push(err647);
                  }
                  errors++;
                }
              }
              var valid399 = _errs762 === errors;
              if (valid399) {
                const err648 = { instancePath: instancePath + "/sign_in/email_link/verification_path", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err648];
                } else {
                  vErrors.push(err648);
                }
                errors++;
              } else {
                errors = _errs761;
                if (vErrors !== null) {
                  if (_errs761) {
                    vErrors.length = _errs761;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data233 === "string") {
                if (!pattern50.test(data233)) {
                  const err649 = { instancePath: instancePath + "/sign_in/email_link/verification_path", schemaPath: "#/properties/sign_in/properties/email_link/properties/verification_path/pattern", keyword: "pattern", params: { pattern: "^/[^\\s?#]*$" }, message: 'must match pattern "^/[^\\s?#]*$"' };
                  if (vErrors === null) {
                    vErrors = [err649];
                  } else {
                    vErrors.push(err649);
                  }
                  errors++;
                }
              } else {
                const err650 = { instancePath: instancePath + "/sign_in/email_link/verification_path", schemaPath: "#/properties/sign_in/properties/email_link/properties/verification_path/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err650];
                } else {
                  vErrors.push(err650);
                }
                errors++;
              }
            }
            if (data231.requires !== void 0) {
              let data234 = data231.requires;
              if (typeof data234 !== "string") {
                const err651 = { instancePath: instancePath + "/sign_in/email_link/requires", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err651];
                } else {
                  vErrors.push(err651);
                }
                errors++;
              }
              const _errs768 = errors;
              const _errs769 = errors;
              if (typeof data234 === "string") {
                if (!pattern4.test(data234)) {
                  const err652 = {};
                  if (vErrors === null) {
                    vErrors = [err652];
                  } else {
                    vErrors.push(err652);
                  }
                  errors++;
                }
              }
              var valid402 = _errs769 === errors;
              if (valid402) {
                const err653 = { instancePath: instancePath + "/sign_in/email_link/requires", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err653];
                } else {
                  vErrors.push(err653);
                }
                errors++;
              } else {
                errors = _errs768;
                if (vErrors !== null) {
                  if (_errs768) {
                    vErrors.length = _errs768;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data234 === "string") {
                if (func2(data234) < 1) {
                  const err654 = { instancePath: instancePath + "/sign_in/email_link/requires", schemaPath: "#/properties/sign_in/properties/email_link/properties/requires/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err654];
                  } else {
                    vErrors.push(err654);
                  }
                  errors++;
                }
              } else {
                const err655 = { instancePath: instancePath + "/sign_in/email_link/requires", schemaPath: "#/properties/sign_in/properties/email_link/properties/requires/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err655];
                } else {
                  vErrors.push(err655);
                }
                errors++;
              }
            }
            for (const key65 in data231) {
              if (pattern152.test(key65)) {
                const err656 = { instancePath: instancePath + "/sign_in/email_link/" + key65.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/email_link/patternProperties/%5E(%3F!(%3F%3Averification_path%7Crequires)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err656];
                } else {
                  vErrors.push(err656);
                }
                errors++;
              }
            }
          } else {
            const err657 = { instancePath: instancePath + "/sign_in/email_link", schemaPath: "#/properties/sign_in/properties/email_link/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err657];
            } else {
              vErrors.push(err657);
            }
            errors++;
          }
        }
        for (const key66 in data199) {
          if (pattern112.test(key66)) {
            const err658 = { instancePath: instancePath + "/sign_in/" + key66.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/patternProperties/%5E(%3F!(%3F%3Astaff%7Coutsiders%7Cstaff_provider%7Cpublic_origin_env%7Cconfiguration%7Csecret_files%7Chost_setup%7Cemail_link)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err658];
            } else {
              vErrors.push(err658);
            }
            errors++;
          }
        }
      } else {
        const err659 = { instancePath: instancePath + "/sign_in", schemaPath: "#/properties/sign_in/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err659];
        } else {
          vErrors.push(err659);
        }
        errors++;
      }
    }
    if (data.ai !== void 0) {
      let data237 = data.ai;
      const _errs773 = errors;
      let valid406 = true;
      const _errs774 = errors;
      if (data237 && typeof data237 == "object" && !Array.isArray(data237)) {
        let missing28;
        if (data237.needed === void 0 && (missing28 = "needed")) {
          const err660 = {};
          if (vErrors === null) {
            vErrors = [err660];
          } else {
            vErrors.push(err660);
          }
          errors++;
        } else {
          if (data237.needed !== void 0) {
            if (true !== data237.needed) {
              const err661 = {};
              if (vErrors === null) {
                vErrors = [err661];
              } else {
                vErrors.push(err661);
              }
              errors++;
            }
          }
        }
      }
      var _valid17 = _errs774 === errors;
      errors = _errs773;
      if (vErrors !== null) {
        if (_errs773) {
          vErrors.length = _errs773;
        } else {
          vErrors = null;
        }
      }
      if (_valid17) {
        const _errs776 = errors;
        if (data237 && typeof data237 == "object" && !Array.isArray(data237)) {
          if (data237.capabilities === void 0) {
            const err662 = { instancePath: instancePath + "/ai", schemaPath: "#/properties/ai/allOf/0/then/required", keyword: "required", params: { missingProperty: "capabilities" }, message: "must have required property 'capabilities'" };
            if (vErrors === null) {
              vErrors = [err662];
            } else {
              vErrors.push(err662);
            }
            errors++;
          }
          if (data237.residency === void 0) {
            const err663 = { instancePath: instancePath + "/ai", schemaPath: "#/properties/ai/allOf/0/then/required", keyword: "required", params: { missingProperty: "residency" }, message: "must have required property 'residency'" };
            if (vErrors === null) {
              vErrors = [err663];
            } else {
              vErrors.push(err663);
            }
            errors++;
          }
        }
        var _valid17 = _errs776 === errors;
        valid406 = _valid17;
      }
      if (!valid406) {
        const err664 = { instancePath: instancePath + "/ai", schemaPath: "#/properties/ai/allOf/0/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
        if (vErrors === null) {
          vErrors = [err664];
        } else {
          vErrors.push(err664);
        }
        errors++;
      }
      if (data237 && typeof data237 == "object" && !Array.isArray(data237)) {
        if (data237.needed === void 0) {
          const err665 = { instancePath: instancePath + "/ai", schemaPath: "#/properties/ai/required", keyword: "required", params: { missingProperty: "needed" }, message: "must have required property 'needed'" };
          if (vErrors === null) {
            vErrors = [err665];
          } else {
            vErrors.push(err665);
          }
          errors++;
        }
        for (const key67 in data237) {
          const _errs777 = errors;
          if (typeof key67 !== "string") {
            const err666 = { instancePath: instancePath + "/ai", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key67 };
            if (vErrors === null) {
              vErrors = [err666];
            } else {
              vErrors.push(err666);
            }
            errors++;
          }
          const _errs780 = errors;
          const _errs781 = errors;
          if (typeof key67 === "string") {
            if (!pattern4.test(key67)) {
              const err667 = {};
              if (vErrors === null) {
                vErrors = [err667];
              } else {
                vErrors.push(err667);
              }
              errors++;
            }
          }
          var valid410 = _errs781 === errors;
          if (valid410) {
            const err668 = { instancePath: instancePath + "/ai", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key67 };
            if (vErrors === null) {
              vErrors = [err668];
            } else {
              vErrors.push(err668);
            }
            errors++;
          } else {
            errors = _errs780;
            if (vErrors !== null) {
              if (_errs780) {
                vErrors.length = _errs780;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key67 === "string") {
            if (!pattern5.test(key67)) {
              const err669 = { instancePath: instancePath + "/ai", schemaPath: "#/properties/ai/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key67 };
              if (vErrors === null) {
                vErrors = [err669];
              } else {
                vErrors.push(err669);
              }
              errors++;
            }
          }
          var valid408 = _errs777 === errors;
          if (!valid408) {
            const err670 = { instancePath: instancePath + "/ai", schemaPath: "#/properties/ai/propertyNames", keyword: "propertyNames", params: { propertyName: key67 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err670];
            } else {
              vErrors.push(err670);
            }
            errors++;
          }
        }
        for (const key68 in data237) {
          if (!(key68 === "needed" || key68 === "capabilities" || key68 === "residency" || pattern160.test(key68))) {
            if (!validate21(data237[key68], { instancePath: instancePath + "/ai/" + key68.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data237, parentDataProperty: key68, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data237.needed !== void 0) {
          if (typeof data237.needed !== "boolean") {
            const err671 = { instancePath: instancePath + "/ai/needed", schemaPath: "#/properties/ai/properties/needed/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
            if (vErrors === null) {
              vErrors = [err671];
            } else {
              vErrors.push(err671);
            }
            errors++;
          }
        }
        if (data237.capabilities !== void 0) {
          let data241 = data237.capabilities;
          if (Array.isArray(data241)) {
            if (data241.length < 1) {
              const err672 = { instancePath: instancePath + "/ai/capabilities", schemaPath: "#/properties/ai/properties/capabilities/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
              if (vErrors === null) {
                vErrors = [err672];
              } else {
                vErrors.push(err672);
              }
              errors++;
            }
            const len34 = data241.length;
            for (let i38 = 0; i38 < len34; i38++) {
              let data242 = data241[i38];
              if (typeof data242 !== "string") {
                const err673 = { instancePath: instancePath + "/ai/capabilities/" + i38, schemaPath: "#/properties/ai/properties/capabilities/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err673];
                } else {
                  vErrors.push(err673);
                }
                errors++;
              }
              if (!(data242 === "text" || data242 === "vision" || data242 === "pdf")) {
                const err674 = { instancePath: instancePath + "/ai/capabilities/" + i38, schemaPath: "#/properties/ai/properties/capabilities/items/enum", keyword: "enum", params: { allowedValues: schema31.properties.ai.properties.capabilities.items.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err674];
                } else {
                  vErrors.push(err674);
                }
                errors++;
              }
              if (typeof data242 !== "string") {
                const err675 = { instancePath: instancePath + "/ai/capabilities/" + i38, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err675];
                } else {
                  vErrors.push(err675);
                }
                errors++;
              }
              const _errs793 = errors;
              const _errs794 = errors;
              if (typeof data242 === "string") {
                if (!pattern4.test(data242)) {
                  const err676 = {};
                  if (vErrors === null) {
                    vErrors = [err676];
                  } else {
                    vErrors.push(err676);
                  }
                  errors++;
                }
              }
              var valid417 = _errs794 === errors;
              if (valid417) {
                const err677 = { instancePath: instancePath + "/ai/capabilities/" + i38, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err677];
                } else {
                  vErrors.push(err677);
                }
                errors++;
              } else {
                errors = _errs793;
                if (vErrors !== null) {
                  if (_errs793) {
                    vErrors.length = _errs793;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
            let i39 = data241.length;
            let j4;
            if (i39 > 1) {
              const indices3 = {};
              for (; i39--; ) {
                let item3 = data241[i39];
                if (typeof item3 !== "string") {
                  continue;
                }
                if (typeof indices3[item3] == "number") {
                  j4 = indices3[item3];
                  const err678 = { instancePath: instancePath + "/ai/capabilities", schemaPath: "#/properties/ai/properties/capabilities/uniqueItems", keyword: "uniqueItems", params: { i: i39, j: j4 }, message: "must NOT have duplicate items (items ## " + j4 + " and " + i39 + " are identical)" };
                  if (vErrors === null) {
                    vErrors = [err678];
                  } else {
                    vErrors.push(err678);
                  }
                  errors++;
                  break;
                }
                indices3[item3] = i39;
              }
            }
          } else {
            const err679 = { instancePath: instancePath + "/ai/capabilities", schemaPath: "#/properties/ai/properties/capabilities/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            if (vErrors === null) {
              vErrors = [err679];
            } else {
              vErrors.push(err679);
            }
            errors++;
          }
        }
        if (data237.residency !== void 0) {
          let data243 = data237.residency;
          if (typeof data243 !== "string") {
            const err680 = { instancePath: instancePath + "/ai/residency", schemaPath: "#/properties/ai/properties/residency/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err680];
            } else {
              vErrors.push(err680);
            }
            errors++;
          }
          if (!(data243 === "uk" || data243 === "eu" || data243 === "any")) {
            const err681 = { instancePath: instancePath + "/ai/residency", schemaPath: "#/properties/ai/properties/residency/enum", keyword: "enum", params: { allowedValues: schema31.properties.ai.properties.residency.enum }, message: "must be equal to one of the allowed values" };
            if (vErrors === null) {
              vErrors = [err681];
            } else {
              vErrors.push(err681);
            }
            errors++;
          }
          if (typeof data243 !== "string") {
            const err682 = { instancePath: instancePath + "/ai/residency", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err682];
            } else {
              vErrors.push(err682);
            }
            errors++;
          }
          const _errs800 = errors;
          const _errs801 = errors;
          if (typeof data243 === "string") {
            if (!pattern4.test(data243)) {
              const err683 = {};
              if (vErrors === null) {
                vErrors = [err683];
              } else {
                vErrors.push(err683);
              }
              errors++;
            }
          }
          var valid421 = _errs801 === errors;
          if (valid421) {
            const err684 = { instancePath: instancePath + "/ai/residency", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err684];
            } else {
              vErrors.push(err684);
            }
            errors++;
          } else {
            errors = _errs800;
            if (vErrors !== null) {
              if (_errs800) {
                vErrors.length = _errs800;
              } else {
                vErrors = null;
              }
            }
          }
        }
        for (const key69 in data237) {
          if (pattern160.test(key69)) {
            const err685 = { instancePath: instancePath + "/ai/" + key69.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/ai/patternProperties/%5E(%3F!(%3F%3Aneeded%7Ccapabilities%7Cresidency)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err685];
            } else {
              vErrors.push(err685);
            }
            errors++;
          }
        }
      } else {
        const err686 = { instancePath: instancePath + "/ai", schemaPath: "#/properties/ai/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err686];
        } else {
          vErrors.push(err686);
        }
        errors++;
      }
    }
    if (data.access !== void 0) {
      let data245 = data.access;
      if (typeof data245 !== "string") {
        const err687 = { instancePath: instancePath + "/access", schemaPath: "#/properties/access/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        if (vErrors === null) {
          vErrors = [err687];
        } else {
          vErrors.push(err687);
        }
        errors++;
      }
      if (!(data245 === "private" || data245 === "invitation" || data245 === "public")) {
        const err688 = { instancePath: instancePath + "/access", schemaPath: "#/properties/access/enum", keyword: "enum", params: { allowedValues: schema31.properties.access.enum }, message: "must be equal to one of the allowed values" };
        if (vErrors === null) {
          vErrors = [err688];
        } else {
          vErrors.push(err688);
        }
        errors++;
      }
      if (typeof data245 !== "string") {
        const err689 = { instancePath: instancePath + "/access", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        if (vErrors === null) {
          vErrors = [err689];
        } else {
          vErrors.push(err689);
        }
        errors++;
      }
      const _errs807 = errors;
      const _errs808 = errors;
      if (typeof data245 === "string") {
        if (!pattern4.test(data245)) {
          const err690 = {};
          if (vErrors === null) {
            vErrors = [err690];
          } else {
            vErrors.push(err690);
          }
          errors++;
        }
      }
      var valid425 = _errs808 === errors;
      if (valid425) {
        const err691 = { instancePath: instancePath + "/access", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
        if (vErrors === null) {
          vErrors = [err691];
        } else {
          vErrors.push(err691);
        }
        errors++;
      } else {
        errors = _errs807;
        if (vErrors !== null) {
          if (_errs807) {
            vErrors.length = _errs807;
          } else {
            vErrors = null;
          }
        }
      }
    }
    if (data.residency !== void 0) {
      let data246 = data.residency;
      if (typeof data246 !== "string") {
        const err692 = { instancePath: instancePath + "/residency", schemaPath: "#/properties/residency/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        if (vErrors === null) {
          vErrors = [err692];
        } else {
          vErrors.push(err692);
        }
        errors++;
      }
      if (!(data246 === "uk" || data246 === "eu" || data246 === "any")) {
        const err693 = { instancePath: instancePath + "/residency", schemaPath: "#/properties/residency/enum", keyword: "enum", params: { allowedValues: schema31.properties.residency.enum }, message: "must be equal to one of the allowed values" };
        if (vErrors === null) {
          vErrors = [err693];
        } else {
          vErrors.push(err693);
        }
        errors++;
      }
      if (typeof data246 !== "string") {
        const err694 = { instancePath: instancePath + "/residency", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        if (vErrors === null) {
          vErrors = [err694];
        } else {
          vErrors.push(err694);
        }
        errors++;
      }
      const _errs814 = errors;
      const _errs815 = errors;
      if (typeof data246 === "string") {
        if (!pattern4.test(data246)) {
          const err695 = {};
          if (vErrors === null) {
            vErrors = [err695];
          } else {
            vErrors.push(err695);
          }
          errors++;
        }
      }
      var valid428 = _errs815 === errors;
      if (valid428) {
        const err696 = { instancePath: instancePath + "/residency", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
        if (vErrors === null) {
          vErrors = [err696];
        } else {
          vErrors.push(err696);
        }
        errors++;
      } else {
        errors = _errs814;
        if (vErrors !== null) {
          if (_errs814) {
            vErrors.length = _errs814;
          } else {
            vErrors = null;
          }
        }
      }
    }
    if (data.data_risk !== void 0) {
      let data247 = data.data_risk;
      if (Array.isArray(data247)) {
        const len35 = data247.length;
        for (let i40 = 0; i40 < len35; i40++) {
          let data248 = data247[i40];
          if (typeof data248 !== "string") {
            const err697 = { instancePath: instancePath + "/data_risk/" + i40, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err697];
            } else {
              vErrors.push(err697);
            }
            errors++;
          }
          const _errs823 = errors;
          const _errs824 = errors;
          if (typeof data248 === "string") {
            if (!pattern4.test(data248)) {
              const err698 = {};
              if (vErrors === null) {
                vErrors = [err698];
              } else {
                vErrors.push(err698);
              }
              errors++;
            }
          }
          var valid433 = _errs824 === errors;
          if (valid433) {
            const err699 = { instancePath: instancePath + "/data_risk/" + i40, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err699];
            } else {
              vErrors.push(err699);
            }
            errors++;
          } else {
            errors = _errs823;
            if (vErrors !== null) {
              if (_errs823) {
                vErrors.length = _errs823;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data248 === "string") {
            if (func2(data248) < 1) {
              const err700 = { instancePath: instancePath + "/data_risk/" + i40, schemaPath: "#/properties/data_risk/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err700];
              } else {
                vErrors.push(err700);
              }
              errors++;
            }
          } else {
            const err701 = { instancePath: instancePath + "/data_risk/" + i40, schemaPath: "#/properties/data_risk/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err701];
            } else {
              vErrors.push(err701);
            }
            errors++;
          }
        }
        let i41 = data247.length;
        let j5;
        if (i41 > 1) {
          const indices4 = {};
          for (; i41--; ) {
            let item4 = data247[i41];
            if (typeof item4 !== "string") {
              continue;
            }
            if (typeof indices4[item4] == "number") {
              j5 = indices4[item4];
              const err702 = { instancePath: instancePath + "/data_risk", schemaPath: "#/properties/data_risk/uniqueItems", keyword: "uniqueItems", params: { i: i41, j: j5 }, message: "must NOT have duplicate items (items ## " + j5 + " and " + i41 + " are identical)" };
              if (vErrors === null) {
                vErrors = [err702];
              } else {
                vErrors.push(err702);
              }
              errors++;
              break;
            }
            indices4[item4] = i41;
          }
        }
      } else {
        const err703 = { instancePath: instancePath + "/data_risk", schemaPath: "#/properties/data_risk/type", keyword: "type", params: { type: "array" }, message: "must be array" };
        if (vErrors === null) {
          vErrors = [err703];
        } else {
          vErrors.push(err703);
        }
        errors++;
      }
    }
    if (data.recovery !== void 0) {
      let data249 = data.recovery;
      if (data249 && typeof data249 == "object" && !Array.isArray(data249)) {
        if (data249.max_data_loss_hours === void 0) {
          const err704 = { instancePath: instancePath + "/recovery", schemaPath: "#/properties/recovery/required", keyword: "required", params: { missingProperty: "max_data_loss_hours" }, message: "must have required property 'max_data_loss_hours'" };
          if (vErrors === null) {
            vErrors = [err704];
          } else {
            vErrors.push(err704);
          }
          errors++;
        }
        if (data249.max_restore_hours === void 0) {
          const err705 = { instancePath: instancePath + "/recovery", schemaPath: "#/properties/recovery/required", keyword: "required", params: { missingProperty: "max_restore_hours" }, message: "must have required property 'max_restore_hours'" };
          if (vErrors === null) {
            vErrors = [err705];
          } else {
            vErrors.push(err705);
          }
          errors++;
        }
        for (const key70 in data249) {
          const _errs827 = errors;
          if (typeof key70 !== "string") {
            const err706 = { instancePath: instancePath + "/recovery", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key70 };
            if (vErrors === null) {
              vErrors = [err706];
            } else {
              vErrors.push(err706);
            }
            errors++;
          }
          const _errs830 = errors;
          const _errs831 = errors;
          if (typeof key70 === "string") {
            if (!pattern4.test(key70)) {
              const err707 = {};
              if (vErrors === null) {
                vErrors = [err707];
              } else {
                vErrors.push(err707);
              }
              errors++;
            }
          }
          var valid437 = _errs831 === errors;
          if (valid437) {
            const err708 = { instancePath: instancePath + "/recovery", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key70 };
            if (vErrors === null) {
              vErrors = [err708];
            } else {
              vErrors.push(err708);
            }
            errors++;
          } else {
            errors = _errs830;
            if (vErrors !== null) {
              if (_errs830) {
                vErrors.length = _errs830;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key70 === "string") {
            if (!pattern5.test(key70)) {
              const err709 = { instancePath: instancePath + "/recovery", schemaPath: "#/properties/recovery/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key70 };
              if (vErrors === null) {
                vErrors = [err709];
              } else {
                vErrors.push(err709);
              }
              errors++;
            }
          }
          var valid435 = _errs827 === errors;
          if (!valid435) {
            const err710 = { instancePath: instancePath + "/recovery", schemaPath: "#/properties/recovery/propertyNames", keyword: "propertyNames", params: { propertyName: key70 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err710];
            } else {
              vErrors.push(err710);
            }
            errors++;
          }
        }
        for (const key71 in data249) {
          if (!(key71 === "max_data_loss_hours" || key71 === "max_restore_hours" || pattern169.test(key71))) {
            if (!validate21(data249[key71], { instancePath: instancePath + "/recovery/" + key71.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data249, parentDataProperty: key71, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data249.max_data_loss_hours !== void 0) {
          let data251 = data249.max_data_loss_hours;
          if (typeof data251 == "number" && isFinite(data251)) {
            if (data251 < 0 || isNaN(data251)) {
              const err711 = { instancePath: instancePath + "/recovery/max_data_loss_hours", schemaPath: "#/properties/recovery/properties/max_data_loss_hours/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
              if (vErrors === null) {
                vErrors = [err711];
              } else {
                vErrors.push(err711);
              }
              errors++;
            }
          } else {
            const err712 = { instancePath: instancePath + "/recovery/max_data_loss_hours", schemaPath: "#/properties/recovery/properties/max_data_loss_hours/type", keyword: "type", params: { type: "number" }, message: "must be number" };
            if (vErrors === null) {
              vErrors = [err712];
            } else {
              vErrors.push(err712);
            }
            errors++;
          }
        }
        if (data249.max_restore_hours !== void 0) {
          let data252 = data249.max_restore_hours;
          if (typeof data252 == "number" && isFinite(data252)) {
            if (data252 <= 0 || isNaN(data252)) {
              const err713 = { instancePath: instancePath + "/recovery/max_restore_hours", schemaPath: "#/properties/recovery/properties/max_restore_hours/exclusiveMinimum", keyword: "exclusiveMinimum", params: { comparison: ">", limit: 0 }, message: "must be > 0" };
              if (vErrors === null) {
                vErrors = [err713];
              } else {
                vErrors.push(err713);
              }
              errors++;
            }
          } else {
            const err714 = { instancePath: instancePath + "/recovery/max_restore_hours", schemaPath: "#/properties/recovery/properties/max_restore_hours/type", keyword: "type", params: { type: "number" }, message: "must be number" };
            if (vErrors === null) {
              vErrors = [err714];
            } else {
              vErrors.push(err714);
            }
            errors++;
          }
        }
        for (const key72 in data249) {
          if (pattern169.test(key72)) {
            const err715 = { instancePath: instancePath + "/recovery/" + key72.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/recovery/patternProperties/%5E(%3F!(%3F%3Amax_data_loss_hours%7Cmax_restore_hours)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err715];
            } else {
              vErrors.push(err715);
            }
            errors++;
          }
        }
      } else {
        const err716 = { instancePath: instancePath + "/recovery", schemaPath: "#/properties/recovery/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err716];
        } else {
          vErrors.push(err716);
        }
        errors++;
      }
    }
    if (data.limits !== void 0) {
      let data254 = data.limits;
      if (data254 && typeof data254 == "object" && !Array.isArray(data254)) {
        if (data254.longest_request_seconds === void 0) {
          const err717 = { instancePath: instancePath + "/limits", schemaPath: "#/properties/limits/required", keyword: "required", params: { missingProperty: "longest_request_seconds" }, message: "must have required property 'longest_request_seconds'" };
          if (vErrors === null) {
            vErrors = [err717];
          } else {
            vErrors.push(err717);
          }
          errors++;
        }
        if (data254.memory_mb === void 0) {
          const err718 = { instancePath: instancePath + "/limits", schemaPath: "#/properties/limits/required", keyword: "required", params: { missingProperty: "memory_mb" }, message: "must have required property 'memory_mb'" };
          if (vErrors === null) {
            vErrors = [err718];
          } else {
            vErrors.push(err718);
          }
          errors++;
        }
        if (data254.outbound_internet === void 0) {
          const err719 = { instancePath: instancePath + "/limits", schemaPath: "#/properties/limits/required", keyword: "required", params: { missingProperty: "outbound_internet" }, message: "must have required property 'outbound_internet'" };
          if (vErrors === null) {
            vErrors = [err719];
          } else {
            vErrors.push(err719);
          }
          errors++;
        }
        for (const key73 in data254) {
          const _errs840 = errors;
          if (typeof key73 !== "string") {
            const err720 = { instancePath: instancePath + "/limits", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key73 };
            if (vErrors === null) {
              vErrors = [err720];
            } else {
              vErrors.push(err720);
            }
            errors++;
          }
          const _errs843 = errors;
          const _errs844 = errors;
          if (typeof key73 === "string") {
            if (!pattern4.test(key73)) {
              const err721 = {};
              if (vErrors === null) {
                vErrors = [err721];
              } else {
                vErrors.push(err721);
              }
              errors++;
            }
          }
          var valid443 = _errs844 === errors;
          if (valid443) {
            const err722 = { instancePath: instancePath + "/limits", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key73 };
            if (vErrors === null) {
              vErrors = [err722];
            } else {
              vErrors.push(err722);
            }
            errors++;
          } else {
            errors = _errs843;
            if (vErrors !== null) {
              if (_errs843) {
                vErrors.length = _errs843;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key73 === "string") {
            if (!pattern5.test(key73)) {
              const err723 = { instancePath: instancePath + "/limits", schemaPath: "#/properties/limits/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key73 };
              if (vErrors === null) {
                vErrors = [err723];
              } else {
                vErrors.push(err723);
              }
              errors++;
            }
          }
          var valid441 = _errs840 === errors;
          if (!valid441) {
            const err724 = { instancePath: instancePath + "/limits", schemaPath: "#/properties/limits/propertyNames", keyword: "propertyNames", params: { propertyName: key73 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err724];
            } else {
              vErrors.push(err724);
            }
            errors++;
          }
        }
        for (const key74 in data254) {
          if (!(key74 === "longest_request_seconds" || key74 === "memory_mb" || key74 === "outbound_internet" || pattern173.test(key74))) {
            if (!validate21(data254[key74], { instancePath: instancePath + "/limits/" + key74.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data254, parentDataProperty: key74, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data254.longest_request_seconds !== void 0) {
          let data256 = data254.longest_request_seconds;
          if (!(typeof data256 == "number" && (!(data256 % 1) && !isNaN(data256)) && isFinite(data256))) {
            const err725 = { instancePath: instancePath + "/limits/longest_request_seconds", schemaPath: "#/properties/limits/properties/longest_request_seconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            if (vErrors === null) {
              vErrors = [err725];
            } else {
              vErrors.push(err725);
            }
            errors++;
          }
          if (typeof data256 == "number" && isFinite(data256)) {
            if (data256 < 1 || isNaN(data256)) {
              const err726 = { instancePath: instancePath + "/limits/longest_request_seconds", schemaPath: "#/properties/limits/properties/longest_request_seconds/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
              if (vErrors === null) {
                vErrors = [err726];
              } else {
                vErrors.push(err726);
              }
              errors++;
            }
          }
        }
        if (data254.memory_mb !== void 0) {
          let data257 = data254.memory_mb;
          if (!(typeof data257 == "number" && (!(data257 % 1) && !isNaN(data257)) && isFinite(data257))) {
            const err727 = { instancePath: instancePath + "/limits/memory_mb", schemaPath: "#/properties/limits/properties/memory_mb/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            if (vErrors === null) {
              vErrors = [err727];
            } else {
              vErrors.push(err727);
            }
            errors++;
          }
          if (typeof data257 == "number" && isFinite(data257)) {
            if (data257 < 1 || isNaN(data257)) {
              const err728 = { instancePath: instancePath + "/limits/memory_mb", schemaPath: "#/properties/limits/properties/memory_mb/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
              if (vErrors === null) {
                vErrors = [err728];
              } else {
                vErrors.push(err728);
              }
              errors++;
            }
          }
        }
        if (data254.outbound_internet !== void 0) {
          if (typeof data254.outbound_internet !== "boolean") {
            const err729 = { instancePath: instancePath + "/limits/outbound_internet", schemaPath: "#/properties/limits/properties/outbound_internet/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
            if (vErrors === null) {
              vErrors = [err729];
            } else {
              vErrors.push(err729);
            }
            errors++;
          }
        }
        for (const key75 in data254) {
          if (pattern173.test(key75)) {
            const err730 = { instancePath: instancePath + "/limits/" + key75.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/limits/patternProperties/%5E(%3F!(%3F%3Alongest_request_seconds%7Cmemory_mb%7Coutbound_internet)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err730];
            } else {
              vErrors.push(err730);
            }
            errors++;
          }
        }
      } else {
        const err731 = { instancePath: instancePath + "/limits", schemaPath: "#/properties/limits/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err731];
        } else {
          vErrors.push(err731);
        }
        errors++;
      }
    }
    if (data.previews !== void 0) {
      let data260 = data.previews;
      if (data260 && typeof data260 == "object" && !Array.isArray(data260)) {
        if (data260.wanted === void 0) {
          const err732 = { instancePath: instancePath + "/previews", schemaPath: "#/properties/previews/required", keyword: "required", params: { missingProperty: "wanted" }, message: "must have required property 'wanted'" };
          if (vErrors === null) {
            vErrors = [err732];
          } else {
            vErrors.push(err732);
          }
          errors++;
        }
        if (data260.data === void 0) {
          const err733 = { instancePath: instancePath + "/previews", schemaPath: "#/properties/previews/required", keyword: "required", params: { missingProperty: "data" }, message: "must have required property 'data'" };
          if (vErrors === null) {
            vErrors = [err733];
          } else {
            vErrors.push(err733);
          }
          errors++;
        }
        for (const key76 in data260) {
          const _errs855 = errors;
          if (typeof key76 !== "string") {
            const err734 = { instancePath: instancePath + "/previews", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key76 };
            if (vErrors === null) {
              vErrors = [err734];
            } else {
              vErrors.push(err734);
            }
            errors++;
          }
          const _errs858 = errors;
          const _errs859 = errors;
          if (typeof key76 === "string") {
            if (!pattern4.test(key76)) {
              const err735 = {};
              if (vErrors === null) {
                vErrors = [err735];
              } else {
                vErrors.push(err735);
              }
              errors++;
            }
          }
          var valid449 = _errs859 === errors;
          if (valid449) {
            const err736 = { instancePath: instancePath + "/previews", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key76 };
            if (vErrors === null) {
              vErrors = [err736];
            } else {
              vErrors.push(err736);
            }
            errors++;
          } else {
            errors = _errs858;
            if (vErrors !== null) {
              if (_errs858) {
                vErrors.length = _errs858;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key76 === "string") {
            if (!pattern5.test(key76)) {
              const err737 = { instancePath: instancePath + "/previews", schemaPath: "#/properties/previews/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key76 };
              if (vErrors === null) {
                vErrors = [err737];
              } else {
                vErrors.push(err737);
              }
              errors++;
            }
          }
          var valid447 = _errs855 === errors;
          if (!valid447) {
            const err738 = { instancePath: instancePath + "/previews", schemaPath: "#/properties/previews/propertyNames", keyword: "propertyNames", params: { propertyName: key76 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err738];
            } else {
              vErrors.push(err738);
            }
            errors++;
          }
        }
        for (const key77 in data260) {
          if (!(key77 === "wanted" || key77 === "data" || pattern177.test(key77))) {
            if (!validate21(data260[key77], { instancePath: instancePath + "/previews/" + key77.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data260, parentDataProperty: key77, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data260.wanted !== void 0) {
          if (typeof data260.wanted !== "boolean") {
            const err739 = { instancePath: instancePath + "/previews/wanted", schemaPath: "#/properties/previews/properties/wanted/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
            if (vErrors === null) {
              vErrors = [err739];
            } else {
              vErrors.push(err739);
            }
            errors++;
          }
        }
        if (data260.data !== void 0) {
          if ("separate-database" !== data260.data) {
            const err740 = { instancePath: instancePath + "/previews/data", schemaPath: "#/properties/previews/properties/data/const", keyword: "const", params: { allowedValue: "separate-database" }, message: "must be equal to constant" };
            if (vErrors === null) {
              vErrors = [err740];
            } else {
              vErrors.push(err740);
            }
            errors++;
          }
        }
        for (const key78 in data260) {
          if (pattern177.test(key78)) {
            const err741 = { instancePath: instancePath + "/previews/" + key78.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/previews/patternProperties/%5E(%3F!(%3F%3Awanted%7Cdata)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err741];
            } else {
              vErrors.push(err741);
            }
            errors++;
          }
        }
      } else {
        const err742 = { instancePath: instancePath + "/previews", schemaPath: "#/properties/previews/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err742];
        } else {
          vErrors.push(err742);
        }
        errors++;
      }
    }
    if (data.outside_services !== void 0) {
      let data265 = data.outside_services;
      if (Array.isArray(data265)) {
        if (data265.length > 1) {
          const err743 = { instancePath: instancePath + "/outside_services", schemaPath: "#/properties/outside_services/maxItems", keyword: "maxItems", params: { limit: 1 }, message: "must NOT have more than 1 items" };
          if (vErrors === null) {
            vErrors = [err743];
          } else {
            vErrors.push(err743);
          }
          errors++;
        }
        if (data265.length < 1) {
          const err744 = { instancePath: instancePath + "/outside_services", schemaPath: "#/properties/outside_services/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
          if (vErrors === null) {
            vErrors = [err744];
          } else {
            vErrors.push(err744);
          }
          errors++;
        }
        const len36 = data265.length;
        for (let i42 = 0; i42 < len36; i42++) {
          let data266 = data265[i42];
          const _errs870 = errors;
          let valid456 = true;
          const _errs871 = errors;
          if (data266 && typeof data266 == "object" && !Array.isArray(data266)) {
            let missing29;
            if (data266.provides === void 0 && (missing29 = "provides")) {
              const err745 = {};
              if (vErrors === null) {
                vErrors = [err745];
              } else {
                vErrors.push(err745);
              }
              errors++;
            } else {
              if (data266.provides !== void 0) {
                let data267 = data266.provides;
                if (Array.isArray(data267)) {
                  const _errs873 = errors;
                  const len37 = data267.length;
                  for (let i43 = 0; i43 < len37; i43++) {
                    const _errs874 = errors;
                    if ("database" !== data267[i43]) {
                      const err746 = {};
                      if (vErrors === null) {
                        vErrors = [err746];
                      } else {
                        vErrors.push(err746);
                      }
                      errors++;
                    }
                    var valid458 = _errs874 === errors;
                    if (valid458) {
                      break;
                    }
                  }
                  if (!valid458) {
                    const err747 = {};
                    if (vErrors === null) {
                      vErrors = [err747];
                    } else {
                      vErrors.push(err747);
                    }
                    errors++;
                  } else {
                    errors = _errs873;
                    if (vErrors !== null) {
                      if (_errs873) {
                        vErrors.length = _errs873;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                }
              }
            }
          }
          var _valid18 = _errs871 === errors;
          errors = _errs870;
          if (vErrors !== null) {
            if (_errs870) {
              vErrors.length = _errs870;
            } else {
              vErrors = null;
            }
          }
          if (_valid18) {
            const _errs875 = errors;
            if (data266 && typeof data266 == "object" && !Array.isArray(data266)) {
              if (data266.migrations === void 0) {
                const err748 = { instancePath: instancePath + "/outside_services/" + i42, schemaPath: "#/properties/outside_services/items/allOf/0/then/required", keyword: "required", params: { missingProperty: "migrations" }, message: "must have required property 'migrations'" };
                if (vErrors === null) {
                  vErrors = [err748];
                } else {
                  vErrors.push(err748);
                }
                errors++;
              }
            }
            var _valid18 = _errs875 === errors;
            valid456 = _valid18;
          }
          if (!valid456) {
            const err749 = { instancePath: instancePath + "/outside_services/" + i42, schemaPath: "#/properties/outside_services/items/allOf/0/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
            if (vErrors === null) {
              vErrors = [err749];
            } else {
              vErrors.push(err749);
            }
            errors++;
          }
          const _errs877 = errors;
          let valid459 = true;
          const _errs878 = errors;
          if (data266 && typeof data266 == "object" && !Array.isArray(data266)) {
            let missing30;
            if (data266.provides === void 0 && (missing30 = "provides")) {
              const err750 = {};
              if (vErrors === null) {
                vErrors = [err750];
              } else {
                vErrors.push(err750);
              }
              errors++;
            } else {
              if (data266.provides !== void 0) {
                let data269 = data266.provides;
                if (Array.isArray(data269)) {
                  const _errs880 = errors;
                  const len38 = data269.length;
                  for (let i44 = 0; i44 < len38; i44++) {
                    const _errs881 = errors;
                    if ("sign_in" !== data269[i44]) {
                      const err751 = {};
                      if (vErrors === null) {
                        vErrors = [err751];
                      } else {
                        vErrors.push(err751);
                      }
                      errors++;
                    }
                    var valid461 = _errs881 === errors;
                    if (valid461) {
                      break;
                    }
                  }
                  if (!valid461) {
                    const err752 = {};
                    if (vErrors === null) {
                      vErrors = [err752];
                    } else {
                      vErrors.push(err752);
                    }
                    errors++;
                  } else {
                    errors = _errs880;
                    if (vErrors !== null) {
                      if (_errs880) {
                        vErrors.length = _errs880;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                }
              }
            }
          }
          var _valid19 = _errs878 === errors;
          errors = _errs877;
          if (vErrors !== null) {
            if (_errs877) {
              vErrors.length = _errs877;
            } else {
              vErrors = null;
            }
          }
          if (_valid19) {
            const _errs882 = errors;
            if (data266 && typeof data266 == "object" && !Array.isArray(data266)) {
              if (data266.sign_in_redirect_paths === void 0) {
                const err753 = { instancePath: instancePath + "/outside_services/" + i42, schemaPath: "#/properties/outside_services/items/allOf/1/then/required", keyword: "required", params: { missingProperty: "sign_in_redirect_paths" }, message: "must have required property 'sign_in_redirect_paths'" };
                if (vErrors === null) {
                  vErrors = [err753];
                } else {
                  vErrors.push(err753);
                }
                errors++;
              }
            }
            var _valid19 = _errs882 === errors;
            valid459 = _valid19;
          }
          if (!valid459) {
            const err754 = { instancePath: instancePath + "/outside_services/" + i42, schemaPath: "#/properties/outside_services/items/allOf/1/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
            if (vErrors === null) {
              vErrors = [err754];
            } else {
              vErrors.push(err754);
            }
            errors++;
          }
          if (data266 && typeof data266 == "object" && !Array.isArray(data266)) {
            if (data266.service === void 0) {
              const err755 = { instancePath: instancePath + "/outside_services/" + i42, schemaPath: "#/properties/outside_services/items/required", keyword: "required", params: { missingProperty: "service" }, message: "must have required property 'service'" };
              if (vErrors === null) {
                vErrors = [err755];
              } else {
                vErrors.push(err755);
              }
              errors++;
            }
            if (data266.provides === void 0) {
              const err756 = { instancePath: instancePath + "/outside_services/" + i42, schemaPath: "#/properties/outside_services/items/required", keyword: "required", params: { missingProperty: "provides" }, message: "must have required property 'provides'" };
              if (vErrors === null) {
                vErrors = [err756];
              } else {
                vErrors.push(err756);
              }
              errors++;
            }
            if (data266.config_names === void 0) {
              const err757 = { instancePath: instancePath + "/outside_services/" + i42, schemaPath: "#/properties/outside_services/items/required", keyword: "required", params: { missingProperty: "config_names" }, message: "must have required property 'config_names'" };
              if (vErrors === null) {
                vErrors = [err757];
              } else {
                vErrors.push(err757);
              }
              errors++;
            }
            if (data266.recovery === void 0) {
              const err758 = { instancePath: instancePath + "/outside_services/" + i42, schemaPath: "#/properties/outside_services/items/required", keyword: "required", params: { missingProperty: "recovery" }, message: "must have required property 'recovery'" };
              if (vErrors === null) {
                vErrors = [err758];
              } else {
                vErrors.push(err758);
              }
              errors++;
            }
            for (const key79 in data266) {
              const _errs883 = errors;
              if (typeof key79 !== "string") {
                const err759 = { instancePath: instancePath + "/outside_services/" + i42, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key79 };
                if (vErrors === null) {
                  vErrors = [err759];
                } else {
                  vErrors.push(err759);
                }
                errors++;
              }
              const _errs886 = errors;
              const _errs887 = errors;
              if (typeof key79 === "string") {
                if (!pattern4.test(key79)) {
                  const err760 = {};
                  if (vErrors === null) {
                    vErrors = [err760];
                  } else {
                    vErrors.push(err760);
                  }
                  errors++;
                }
              }
              var valid464 = _errs887 === errors;
              if (valid464) {
                const err761 = { instancePath: instancePath + "/outside_services/" + i42, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key79 };
                if (vErrors === null) {
                  vErrors = [err761];
                } else {
                  vErrors.push(err761);
                }
                errors++;
              } else {
                errors = _errs886;
                if (vErrors !== null) {
                  if (_errs886) {
                    vErrors.length = _errs886;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key79 === "string") {
                if (!pattern5.test(key79)) {
                  const err762 = { instancePath: instancePath + "/outside_services/" + i42, schemaPath: "#/properties/outside_services/items/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key79 };
                  if (vErrors === null) {
                    vErrors = [err762];
                  } else {
                    vErrors.push(err762);
                  }
                  errors++;
                }
              }
              var valid462 = _errs883 === errors;
              if (!valid462) {
                const err763 = { instancePath: instancePath + "/outside_services/" + i42, schemaPath: "#/properties/outside_services/items/propertyNames", keyword: "propertyNames", params: { propertyName: key79 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err763];
                } else {
                  vErrors.push(err763);
                }
                errors++;
              }
            }
            for (const key80 in data266) {
              if (!(key80 === "service" || key80 === "provides" || key80 === "region" || key80 === "config_names" || key80 === "migrations" || key80 === "sign_in_redirect_paths" || key80 === "recovery" || pattern181.test(key80))) {
                if (!validate21(data266[key80], { instancePath: instancePath + "/outside_services/" + i42 + "/" + key80.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data266, parentDataProperty: key80, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data266.service !== void 0) {
              if ("supabase" !== data266.service) {
                const err764 = { instancePath: instancePath + "/outside_services/" + i42 + "/service", schemaPath: "#/properties/outside_services/items/properties/service/const", keyword: "const", params: { allowedValue: "supabase" }, message: "must be equal to constant" };
                if (vErrors === null) {
                  vErrors = [err764];
                } else {
                  vErrors.push(err764);
                }
                errors++;
              }
            }
            if (data266.provides !== void 0) {
              let data273 = data266.provides;
              if (Array.isArray(data273)) {
                if (data273.length < 1) {
                  const err765 = { instancePath: instancePath + "/outside_services/" + i42 + "/provides", schemaPath: "#/properties/outside_services/items/properties/provides/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                  if (vErrors === null) {
                    vErrors = [err765];
                  } else {
                    vErrors.push(err765);
                  }
                  errors++;
                }
                const len39 = data273.length;
                for (let i45 = 0; i45 < len39; i45++) {
                  let data274 = data273[i45];
                  if (!(data274 === "database" || data274 === "sign_in" || data274 === "files" || data274 === "jobs")) {
                    const err766 = { instancePath: instancePath + "/outside_services/" + i42 + "/provides/" + i45, schemaPath: "#/properties/outside_services/items/properties/provides/items/enum", keyword: "enum", params: { allowedValues: schema31.properties.outside_services.items.properties.provides.items.enum }, message: "must be equal to one of the allowed values" };
                    if (vErrors === null) {
                      vErrors = [err766];
                    } else {
                      vErrors.push(err766);
                    }
                    errors++;
                  }
                }
                let i46 = data273.length;
                let j6;
                if (i46 > 1) {
                  outer1: for (; i46--; ) {
                    for (j6 = i46; j6--; ) {
                      if (func0(data273[i46], data273[j6])) {
                        const err767 = { instancePath: instancePath + "/outside_services/" + i42 + "/provides", schemaPath: "#/properties/outside_services/items/properties/provides/uniqueItems", keyword: "uniqueItems", params: { i: i46, j: j6 }, message: "must NOT have duplicate items (items ## " + j6 + " and " + i46 + " are identical)" };
                        if (vErrors === null) {
                          vErrors = [err767];
                        } else {
                          vErrors.push(err767);
                        }
                        errors++;
                        break outer1;
                      }
                    }
                  }
                }
              } else {
                const err768 = { instancePath: instancePath + "/outside_services/" + i42 + "/provides", schemaPath: "#/properties/outside_services/items/properties/provides/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                if (vErrors === null) {
                  vErrors = [err768];
                } else {
                  vErrors.push(err768);
                }
                errors++;
              }
            }
            if (data266.region !== void 0) {
              let data275 = data266.region;
              if (typeof data275 !== "string") {
                const err769 = { instancePath: instancePath + "/outside_services/" + i42 + "/region", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err769];
                } else {
                  vErrors.push(err769);
                }
                errors++;
              }
              const _errs899 = errors;
              const _errs900 = errors;
              if (typeof data275 === "string") {
                if (!pattern4.test(data275)) {
                  const err770 = {};
                  if (vErrors === null) {
                    vErrors = [err770];
                  } else {
                    vErrors.push(err770);
                  }
                  errors++;
                }
              }
              var valid472 = _errs900 === errors;
              if (valid472) {
                const err771 = { instancePath: instancePath + "/outside_services/" + i42 + "/region", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err771];
                } else {
                  vErrors.push(err771);
                }
                errors++;
              } else {
                errors = _errs899;
                if (vErrors !== null) {
                  if (_errs899) {
                    vErrors.length = _errs899;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data275 === "string") {
                if (func2(data275) < 1) {
                  const err772 = { instancePath: instancePath + "/outside_services/" + i42 + "/region", schemaPath: "#/properties/outside_services/items/properties/region/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err772];
                  } else {
                    vErrors.push(err772);
                  }
                  errors++;
                }
              } else {
                const err773 = { instancePath: instancePath + "/outside_services/" + i42 + "/region", schemaPath: "#/properties/outside_services/items/properties/region/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err773];
                } else {
                  vErrors.push(err773);
                }
                errors++;
              }
            }
            if (data266.config_names !== void 0) {
              let data276 = data266.config_names;
              if (Array.isArray(data276)) {
                const len40 = data276.length;
                for (let i47 = 0; i47 < len40; i47++) {
                  let data277 = data276[i47];
                  if (typeof data277 !== "string") {
                    const err774 = { instancePath: instancePath + "/outside_services/" + i42 + "/config_names/" + i47, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err774];
                    } else {
                      vErrors.push(err774);
                    }
                    errors++;
                  }
                  const _errs908 = errors;
                  const _errs909 = errors;
                  if (typeof data277 === "string") {
                    if (!pattern4.test(data277)) {
                      const err775 = {};
                      if (vErrors === null) {
                        vErrors = [err775];
                      } else {
                        vErrors.push(err775);
                      }
                      errors++;
                    }
                  }
                  var valid477 = _errs909 === errors;
                  if (valid477) {
                    const err776 = { instancePath: instancePath + "/outside_services/" + i42 + "/config_names/" + i47, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err776];
                    } else {
                      vErrors.push(err776);
                    }
                    errors++;
                  } else {
                    errors = _errs908;
                    if (vErrors !== null) {
                      if (_errs908) {
                        vErrors.length = _errs908;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data277 === "string") {
                    if (!pattern53.test(data277)) {
                      const err777 = { instancePath: instancePath + "/outside_services/" + i42 + "/config_names/" + i47, schemaPath: "#/properties/outside_services/items/properties/config_names/items/pattern", keyword: "pattern", params: { pattern: "^[A-Z][A-Z0-9_]*$" }, message: 'must match pattern "^[A-Z][A-Z0-9_]*$"' };
                      if (vErrors === null) {
                        vErrors = [err777];
                      } else {
                        vErrors.push(err777);
                      }
                      errors++;
                    }
                  } else {
                    const err778 = { instancePath: instancePath + "/outside_services/" + i42 + "/config_names/" + i47, schemaPath: "#/properties/outside_services/items/properties/config_names/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err778];
                    } else {
                      vErrors.push(err778);
                    }
                    errors++;
                  }
                }
                let i48 = data276.length;
                let j7;
                if (i48 > 1) {
                  const indices5 = {};
                  for (; i48--; ) {
                    let item5 = data276[i48];
                    if (typeof item5 !== "string") {
                      continue;
                    }
                    if (typeof indices5[item5] == "number") {
                      j7 = indices5[item5];
                      const err779 = { instancePath: instancePath + "/outside_services/" + i42 + "/config_names", schemaPath: "#/properties/outside_services/items/properties/config_names/uniqueItems", keyword: "uniqueItems", params: { i: i48, j: j7 }, message: "must NOT have duplicate items (items ## " + j7 + " and " + i48 + " are identical)" };
                      if (vErrors === null) {
                        vErrors = [err779];
                      } else {
                        vErrors.push(err779);
                      }
                      errors++;
                      break;
                    }
                    indices5[item5] = i48;
                  }
                }
              } else {
                const err780 = { instancePath: instancePath + "/outside_services/" + i42 + "/config_names", schemaPath: "#/properties/outside_services/items/properties/config_names/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                if (vErrors === null) {
                  vErrors = [err780];
                } else {
                  vErrors.push(err780);
                }
                errors++;
              }
            }
            if (data266.migrations !== void 0) {
              let data278 = data266.migrations;
              if (data278 && typeof data278 == "object" && !Array.isArray(data278)) {
                if (data278.owner === void 0) {
                  const err781 = { instancePath: instancePath + "/outside_services/" + i42 + "/migrations", schemaPath: "#/properties/outside_services/items/properties/migrations/required", keyword: "required", params: { missingProperty: "owner" }, message: "must have required property 'owner'" };
                  if (vErrors === null) {
                    vErrors = [err781];
                  } else {
                    vErrors.push(err781);
                  }
                  errors++;
                }
                if (data278.command === void 0) {
                  const err782 = { instancePath: instancePath + "/outside_services/" + i42 + "/migrations", schemaPath: "#/properties/outside_services/items/properties/migrations/required", keyword: "required", params: { missingProperty: "command" }, message: "must have required property 'command'" };
                  if (vErrors === null) {
                    vErrors = [err782];
                  } else {
                    vErrors.push(err782);
                  }
                  errors++;
                }
                for (const key81 in data278) {
                  if (!(key81 === "owner" || key81 === "command")) {
                    const err783 = { instancePath: instancePath + "/outside_services/" + i42 + "/migrations", schemaPath: "#/properties/outside_services/items/properties/migrations/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key81 }, message: "must NOT have additional properties" };
                    if (vErrors === null) {
                      vErrors = [err783];
                    } else {
                      vErrors.push(err783);
                    }
                    errors++;
                  }
                }
                if (data278.owner !== void 0) {
                  if ("project" !== data278.owner) {
                    const err784 = { instancePath: instancePath + "/outside_services/" + i42 + "/migrations/owner", schemaPath: "#/properties/outside_services/items/properties/migrations/properties/owner/const", keyword: "const", params: { allowedValue: "project" }, message: "must be equal to constant" };
                    if (vErrors === null) {
                      vErrors = [err784];
                    } else {
                      vErrors.push(err784);
                    }
                    errors++;
                  }
                }
                if (data278.command !== void 0) {
                  if (!validate25(data278.command, { instancePath: instancePath + "/outside_services/" + i42 + "/migrations/command", parentData: data278, parentDataProperty: "command", rootData, dynamicAnchors })) {
                    vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
                    errors = vErrors.length;
                  }
                }
              } else {
                const err785 = { instancePath: instancePath + "/outside_services/" + i42 + "/migrations", schemaPath: "#/properties/outside_services/items/properties/migrations/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                if (vErrors === null) {
                  vErrors = [err785];
                } else {
                  vErrors.push(err785);
                }
                errors++;
              }
            }
            if (data266.sign_in_redirect_paths !== void 0) {
              let data281 = data266.sign_in_redirect_paths;
              if (Array.isArray(data281)) {
                const len41 = data281.length;
                for (let i49 = 0; i49 < len41; i49++) {
                  let data282 = data281[i49];
                  if (typeof data282 !== "string") {
                    const err786 = { instancePath: instancePath + "/outside_services/" + i42 + "/sign_in_redirect_paths/" + i49, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err786];
                    } else {
                      vErrors.push(err786);
                    }
                    errors++;
                  }
                  const _errs922 = errors;
                  const _errs923 = errors;
                  if (typeof data282 === "string") {
                    if (!pattern4.test(data282)) {
                      const err787 = {};
                      if (vErrors === null) {
                        vErrors = [err787];
                      } else {
                        vErrors.push(err787);
                      }
                      errors++;
                    }
                  }
                  var valid484 = _errs923 === errors;
                  if (valid484) {
                    const err788 = { instancePath: instancePath + "/outside_services/" + i42 + "/sign_in_redirect_paths/" + i49, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err788];
                    } else {
                      vErrors.push(err788);
                    }
                    errors++;
                  } else {
                    errors = _errs922;
                    if (vErrors !== null) {
                      if (_errs922) {
                        vErrors.length = _errs922;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data282 === "string") {
                    if (!pattern186.test(data282)) {
                      const err789 = { instancePath: instancePath + "/outside_services/" + i42 + "/sign_in_redirect_paths/" + i49, schemaPath: "#/properties/outside_services/items/properties/sign_in_redirect_paths/items/pattern", keyword: "pattern", params: { pattern: "^/(?!/)[^\\s?#]*$" }, message: 'must match pattern "^/(?!/)[^\\s?#]*$"' };
                      if (vErrors === null) {
                        vErrors = [err789];
                      } else {
                        vErrors.push(err789);
                      }
                      errors++;
                    }
                  } else {
                    const err790 = { instancePath: instancePath + "/outside_services/" + i42 + "/sign_in_redirect_paths/" + i49, schemaPath: "#/properties/outside_services/items/properties/sign_in_redirect_paths/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err790];
                    } else {
                      vErrors.push(err790);
                    }
                    errors++;
                  }
                }
                let i50 = data281.length;
                let j8;
                if (i50 > 1) {
                  const indices6 = {};
                  for (; i50--; ) {
                    let item6 = data281[i50];
                    if (typeof item6 !== "string") {
                      continue;
                    }
                    if (typeof indices6[item6] == "number") {
                      j8 = indices6[item6];
                      const err791 = { instancePath: instancePath + "/outside_services/" + i42 + "/sign_in_redirect_paths", schemaPath: "#/properties/outside_services/items/properties/sign_in_redirect_paths/uniqueItems", keyword: "uniqueItems", params: { i: i50, j: j8 }, message: "must NOT have duplicate items (items ## " + j8 + " and " + i50 + " are identical)" };
                      if (vErrors === null) {
                        vErrors = [err791];
                      } else {
                        vErrors.push(err791);
                      }
                      errors++;
                      break;
                    }
                    indices6[item6] = i50;
                  }
                }
              } else {
                const err792 = { instancePath: instancePath + "/outside_services/" + i42 + "/sign_in_redirect_paths", schemaPath: "#/properties/outside_services/items/properties/sign_in_redirect_paths/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                if (vErrors === null) {
                  vErrors = [err792];
                } else {
                  vErrors.push(err792);
                }
                errors++;
              }
            }
            if (data266.recovery !== void 0) {
              if ("service" !== data266.recovery) {
                const err793 = { instancePath: instancePath + "/outside_services/" + i42 + "/recovery", schemaPath: "#/properties/outside_services/items/properties/recovery/const", keyword: "const", params: { allowedValue: "service" }, message: "must be equal to constant" };
                if (vErrors === null) {
                  vErrors = [err793];
                } else {
                  vErrors.push(err793);
                }
                errors++;
              }
            }
            for (const key82 in data266) {
              if (pattern181.test(key82)) {
                const err794 = { instancePath: instancePath + "/outside_services/" + i42 + "/" + key82.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/outside_services/items/patternProperties/%5E(%3F!(%3F%3Aservice%7Cprovides%7Cregion%7Cconfig_names%7Cmigrations%7Csign_in_redirect_paths%7Crecovery)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err794];
                } else {
                  vErrors.push(err794);
                }
                errors++;
              }
            }
          } else {
            const err795 = { instancePath: instancePath + "/outside_services/" + i42, schemaPath: "#/properties/outside_services/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err795];
            } else {
              vErrors.push(err795);
            }
            errors++;
          }
        }
      } else {
        const err796 = { instancePath: instancePath + "/outside_services", schemaPath: "#/properties/outside_services/type", keyword: "type", params: { type: "array" }, message: "must be array" };
        if (vErrors === null) {
          vErrors = [err796];
        } else {
          vErrors.push(err796);
        }
        errors++;
      }
    }
    for (const key83 in data) {
      if (pattern6.test(key83)) {
        const err797 = { instancePath: instancePath + "/" + key83.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/patternProperties/%5E(%3F!(%3F%3Aschema_version%7Ctool%7Cimage%7Cprocesses%7Chealth%7Cconfig%7Cpostgres%7Cfiles%7Cemail%7Cjobs%7Csign_in%7Cai%7Caccess%7Cresidency%7Cdata_risk%7Crecovery%7Climits%7Cpreviews)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
        if (vErrors === null) {
          vErrors = [err797];
        } else {
          vErrors.push(err797);
        }
        errors++;
      }
    }
  } else {
    const err798 = { instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    if (vErrors === null) {
      vErrors = [err798];
    } else {
      vErrors.push(err798);
    }
    errors++;
  }
  validate20.errors = vErrors;
  return errors === 0;
}
validate20.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };
exports.outsideServiceConfig = validate52;
var pattern189 = new RegExp("^NEXT_PUBLIC_", "u");
var pattern190 = new RegExp("(?:SECRET|SERVICE_ROLE)", "u");
function validate52(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
  let vErrors = null;
  let errors = 0;
  const evaluated0 = validate52.evaluated;
  if (evaluated0.dynamicProps) {
    evaluated0.props = void 0;
  }
  if (evaluated0.dynamicItems) {
    evaluated0.items = void 0;
  }
  if (!(data && typeof data == "object" && !Array.isArray(data))) {
    const err0 = { instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    if (vErrors === null) {
      vErrors = [err0];
    } else {
      vErrors.push(err0);
    }
    errors++;
  }
  const _errs2 = errors;
  let valid1 = true;
  const _errs3 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing0;
    if (data.name === void 0 && (missing0 = "name")) {
      const err1 = {};
      if (vErrors === null) {
        vErrors = [err1];
      } else {
        vErrors.push(err1);
      }
      errors++;
    } else {
      if (data.name !== void 0) {
        let data0 = data.name;
        if (typeof data0 === "string") {
          if (!pattern189.test(data0)) {
            const err2 = {};
            if (vErrors === null) {
              vErrors = [err2];
            } else {
              vErrors.push(err2);
            }
            errors++;
          }
        }
      }
    }
  }
  var _valid0 = _errs3 === errors;
  errors = _errs2;
  if (vErrors !== null) {
    if (_errs2) {
      vErrors.length = _errs2;
    } else {
      vErrors = null;
    }
  }
  if (_valid0) {
    const _errs5 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.kind !== void 0) {
        if ("setting" !== data.kind) {
          const err3 = { instancePath: instancePath + "/kind", schemaPath: "#/allOf/0/then/properties/kind/const", keyword: "const", params: { allowedValue: "setting" }, message: "must be equal to constant" };
          if (vErrors === null) {
            vErrors = [err3];
          } else {
            vErrors.push(err3);
          }
          errors++;
        }
      }
      if (data.phase !== void 0) {
        if ("build" !== data.phase) {
          const err4 = { instancePath: instancePath + "/phase", schemaPath: "#/allOf/0/then/properties/phase/const", keyword: "const", params: { allowedValue: "build" }, message: "must be equal to constant" };
          if (vErrors === null) {
            vErrors = [err4];
          } else {
            vErrors.push(err4);
          }
          errors++;
        }
      }
      if (data.name !== void 0) {
        let data3 = data.name;
        const _errs9 = errors;
        const _errs10 = errors;
        if (typeof data3 === "string") {
          if (!pattern190.test(data3)) {
            const err5 = {};
            if (vErrors === null) {
              vErrors = [err5];
            } else {
              vErrors.push(err5);
            }
            errors++;
          }
        }
        var valid4 = _errs10 === errors;
        if (valid4) {
          const err6 = { instancePath: instancePath + "/name", schemaPath: "#/allOf/0/then/properties/name/not", keyword: "not", params: {}, message: "must NOT be valid" };
          if (vErrors === null) {
            vErrors = [err6];
          } else {
            vErrors.push(err6);
          }
          errors++;
        } else {
          errors = _errs9;
          if (vErrors !== null) {
            if (_errs9) {
              vErrors.length = _errs9;
            } else {
              vErrors = null;
            }
          }
        }
      }
    }
    var _valid0 = _errs5 === errors;
    valid1 = _valid0;
    if (valid1) {
      var props0 = {};
      props0.kind = true;
      props0.phase = true;
      props0.name = true;
    }
  }
  if (!valid1) {
    const err7 = { instancePath, schemaPath: "#/allOf/0/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    if (vErrors === null) {
      vErrors = [err7];
    } else {
      vErrors.push(err7);
    }
    errors++;
  }
  const _errs12 = errors;
  let valid5 = true;
  const _errs13 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing1;
    if (data.name === void 0 && (missing1 = "name")) {
      const err8 = {};
      if (vErrors === null) {
        vErrors = [err8];
      } else {
        vErrors.push(err8);
      }
      errors++;
    } else {
      if (data.name !== void 0) {
        let data4 = data.name;
        if (!(data4 === "SUPABASE_SECRET_KEY" || data4 === "SUPABASE_SERVICE_ROLE_KEY")) {
          const err9 = {};
          if (vErrors === null) {
            vErrors = [err9];
          } else {
            vErrors.push(err9);
          }
          errors++;
        }
      }
    }
  }
  var _valid1 = _errs13 === errors;
  errors = _errs12;
  if (vErrors !== null) {
    if (_errs12) {
      vErrors.length = _errs12;
    } else {
      vErrors = null;
    }
  }
  if (_valid1) {
    const _errs15 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.kind !== void 0) {
        if ("secret" !== data.kind) {
          const err10 = { instancePath: instancePath + "/kind", schemaPath: "#/allOf/1/then/properties/kind/const", keyword: "const", params: { allowedValue: "secret" }, message: "must be equal to constant" };
          if (vErrors === null) {
            vErrors = [err10];
          } else {
            vErrors.push(err10);
          }
          errors++;
        }
      }
      if (data.phase !== void 0) {
        if ("runtime" !== data.phase) {
          const err11 = { instancePath: instancePath + "/phase", schemaPath: "#/allOf/1/then/properties/phase/const", keyword: "const", params: { allowedValue: "runtime" }, message: "must be equal to constant" };
          if (vErrors === null) {
            vErrors = [err11];
          } else {
            vErrors.push(err11);
          }
          errors++;
        }
      }
    }
    var _valid1 = _errs15 === errors;
    valid5 = _valid1;
    if (valid5) {
      var props1 = {};
      props1.kind = true;
      props1.phase = true;
      props1.name = true;
    }
  }
  if (!valid5) {
    const err12 = { instancePath, schemaPath: "#/allOf/1/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
    if (vErrors === null) {
      vErrors = [err12];
    } else {
      vErrors.push(err12);
    }
    errors++;
  }
  if (props0 !== true && props1 !== void 0) {
    if (props1 === true) {
      props0 = true;
    } else {
      props0 = props0 || {};
      Object.assign(props0, props1);
    }
  }
  validate52.errors = vErrors;
  evaluated0.props = props0;
  return errors === 0;
}
validate52.evaluated = { "dynamicProps": true, "dynamicItems": false };

module.exports.schemaHash = "03652e4450235413fc353c147b1e6bf0e7148776f02fe48f9dddd138813a8dd0";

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
