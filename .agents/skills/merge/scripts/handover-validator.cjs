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
module.exports = validate20;
module.exports.default = validate20;
var schema31 = { "$schema": "https://json-schema.org/draft/2020-12/schema", "title": "AI Build Kit handover v1", "description": "AI Build Kit owns hosting/handover.json and this schema. AI Host Kit vendors the published release copy unchanged. The config list declares secrets and settings by name only. Version 1.1 adds request-bound results, running commits, migration rehearsals and held releases in $defs/response; 1.0 handover files remain valid unchanged. Requests are defined in $defs/request. Result definitions became normative in 1.1, before any reader of results existed, so their new required fields do not require a major version. They do not add requirements to handover files. Later changes to results follow the normal version rule: a removal, changed meaning or new required field requires a new major version. Readers accept 1.x; minor versions may add optional fields outside config entries and readers report unknown fields before ignoring them. Config entries remain closed to their descriptive fields in every minor version. After publication, a removal, changed meaning or new required field needs a new major version and a supporting reader update. Free text rejects scheme URLs. Extension keys cannot contain password, passwd, secret, token, key or credential in any letter case. Reference fields accept credential-free HTTPS addresses or repository paths, without queries, fragments, user information, escapes or key text. Validation cannot detect arbitrary secrets disguised as ordinary prose.", "type": "object", "properties": { "schema_version": { "type": "string", "pattern": "^1\\.(0|[1-9][0-9]*)$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "tool": { "type": "object", "properties": { "name": { "type": "string", "minLength": 1, "pattern": "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "owner": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "successor": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["name", "owner"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:name|owner|successor)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "image": { "type": "object", "properties": { "dockerfile": { "$ref": "#/$defs/path" } }, "required": ["dockerfile"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:dockerfile)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "processes": { "type": "object", "properties": { "web": { "type": "object", "properties": { "command": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "port": { "type": "integer", "minimum": 1, "maximum": 65535 } }, "required": ["command", "port"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:command|port)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "worker": { "anyOf": [{ "type": "object", "properties": { "command": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["command"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:command)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, { "type": "null" }] }, "migrate": { "type": "object", "properties": { "command": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "when": { "const": "before-release" } }, "required": ["command", "when"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:command|when)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } } }, "required": ["web", "migrate"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:web|worker|migrate)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "health": { "type": "object", "properties": { "path": { "type": "string", "minLength": 1, "pattern": "^/[^\\s?#]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "checks": { "type": "array", "items": { "type": "string", "enum": ["database", "worker"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "uniqueItems": true, "minItems": 1, "contains": { "const": "database" } }, "commit_env": { "type": "string", "minLength": 1, "pattern": "^[A-Z][A-Z0-9_]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["path", "checks", "commit_env"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:path|checks|commit_env)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "config": { "type": "array", "items": { "type": "object", "properties": { "name": { "type": "string", "minLength": 1, "pattern": "^[A-Z][A-Z0-9_]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "kind": { "type": "string", "enum": ["secret", "setting"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "phase": { "type": "string", "enum": ["build", "runtime"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "source": { "type": "string", "enum": ["generated", "person", "host"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "description": { "$ref": "#/$defs/freeText" } }, "required": ["name", "kind", "phase", "source"], "additionalProperties": false, "allOf": [{ "if": { "properties": { "kind": { "const": "secret" } }, "required": ["kind"] }, "then": { "properties": { "phase": { "const": "runtime" } } } }, { "if": { "properties": { "name": { "enum": ["AUTH_DATABASE_URL", "AUTH_SECRET_FILE", "STAFF_CLIENT_SECRET_FILE", "SMTP_PASSWORD_FILE", "SMTP_USER"] } }, "required": ["name"] }, "then": { "properties": { "kind": { "const": "secret" }, "phase": { "const": "runtime" } } } }], "description": "Declare names and where they come from. Never put values here. Secret names are supplied at runtime." } }, "postgres": { "type": "object", "properties": { "min_major": { "type": "integer", "minimum": 1 }, "extensions": { "type": "array", "items": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "uniqueItems": true }, "roles": { "type": "object", "properties": { "migrate": { "const": "owner" }, "app": { "const": "no-owner-no-bypassrls", "description": "The app role owns no table and cannot bypass row-level security." }, "auth": { "const": "no-owner-no-bypassrls" } }, "required": ["migrate", "app"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:migrate|app|auth)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "sign_in": { "type": "object", "properties": { "schema": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "tables": { "type": "array", "minItems": 1, "uniqueItems": true, "items": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "owner": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "migration": { "$ref": "#/$defs/path" }, "runtime_role": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "permissions": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["schema", "tables", "owner", "migration", "runtime_role", "permissions"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:schema|tables|owner|migration|runtime_role|permissions)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } } }, "required": ["min_major", "extensions", "roles"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:min_major|extensions|roles|sign_in)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "files": { "type": "object", "properties": { "port": { "type": "string", "enum": ["s3", "azure-blob"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "buckets": { "type": "array", "items": { "type": "object", "properties": { "name": { "type": "string", "minLength": 1, "pattern": "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "private": { "type": "boolean" }, "link_minutes": { "type": "integer", "minimum": 1 } }, "required": ["name", "private", "link_minutes"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:name|private|link_minutes)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "minItems": 1 } }, "required": ["port", "buckets"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:port|buckets)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "email": { "type": "object", "properties": { "transport": { "const": "smtp" }, "sender_domain": { "type": "string", "minLength": 1, "pattern": "^(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "inbound": { "type": "boolean" } }, "required": ["transport", "sender_domain", "inbound"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:transport|sender_domain|inbound)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "jobs": { "type": "object", "properties": { "library": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "runner": { "type": "string", "enum": ["worker", "in-app", "host-tick"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "longest_job_seconds": { "type": "integer", "minimum": 1 }, "schedules": { "type": "array", "items": { "type": "object", "properties": { "name": { "type": "string", "minLength": 1, "pattern": "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "cron": { "type": "string", "minLength": 1, "pattern": "^\\S+(?:[ \\t]+\\S+){4}$", "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["name", "cron"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:name|cron)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } } } }, "required": ["library", "runner", "longest_job_seconds", "schedules"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:library|runner|longest_job_seconds|schedules)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "sign_in": { "type": "object", "properties": { "staff": { "anyOf": [{ "type": "object", "properties": { "provider": { "type": "string", "enum": ["entra", "google", "oidc"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "directory": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "outside_refused_test": { "$ref": "#/$defs/path" }, "redirect_path": { "type": "string", "minLength": 1, "pattern": "^/[^\\s?#]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["provider", "directory", "outside_refused_test"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:provider|directory|outside_refused_test|redirect_path)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, { "type": "null" }], "description": "Null when no staff directory is used. Null with outsiders none records a template whose sign-in is not configured yet; it does not approve public access." }, "outsiders": { "type": "string", "enum": ["email-link", "none"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "staff_provider": { "enum": ["none", "microsoft", "google", "oidc"] }, "public_origin_env": { "type": "string", "pattern": "^[A-Z][A-Z0-9_]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "configuration": { "type": "object", "minProperties": 1, "propertyNames": { "type": "string", "pattern": "^[A-Z][A-Z0-9_]{0,63}$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "additionalProperties": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "secret_files": { "type": "array", "minItems": 1, "uniqueItems": true, "items": { "type": "object", "properties": { "name": { "type": "string", "pattern": "^[A-Z][A-Z0-9_]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "required_when": { "enum": ["always", "staff", "smtp-auth"] }, "description": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["name", "required_when", "description"], "additionalProperties": false, "patternProperties": { "^(?!(?:name|required_when|description)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false } } }, "host_setup": { "type": "object", "properties": { "owner": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "request": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "microsoft": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "google": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "callbacks": { "type": "object", "minProperties": 1, "additionalProperties": { "type": "string", "pattern": "^/[^\\s?#]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "properties": { "microsoft": { "type": "string", "pattern": "^/[^\\s?#]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "google": { "type": "string", "pattern": "^/[^\\s?#]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["microsoft", "google"], "patternProperties": { "^(?!(?:microsoft|google)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } } }, "required": ["owner", "request", "microsoft", "google", "callbacks"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:owner|request|microsoft|google|callbacks)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "email_link": { "type": "object", "properties": { "verification_path": { "type": "string", "pattern": "^/[^\\s?#]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "requires": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["verification_path", "requires"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:verification_path|requires)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } } }, "required": ["staff", "outsiders"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:staff|outsiders|staff_provider|public_origin_env|configuration|secret_files|host_setup|email_link)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "ai": { "type": "object", "properties": { "needed": { "type": "boolean" }, "capabilities": { "type": "array", "items": { "type": "string", "enum": ["text", "vision", "pdf"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "minItems": 1, "uniqueItems": true }, "residency": { "type": "string", "enum": ["uk", "eu", "any"], "allOf": [{ "$ref": "#/$defs/freeText" }] } }, "required": ["needed"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "allOf": [{ "if": { "properties": { "needed": { "const": true } }, "required": ["needed"] }, "then": { "required": ["capabilities", "residency"] } }], "patternProperties": { "^(?!(?:needed|capabilities|residency)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "access": { "type": "string", "enum": ["private", "invitation", "public"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "residency": { "type": "string", "enum": ["uk", "eu", "any"], "allOf": [{ "$ref": "#/$defs/freeText" }] }, "data_risk": { "type": "array", "items": { "type": "string", "minLength": 1, "allOf": [{ "$ref": "#/$defs/freeText" }] }, "uniqueItems": true }, "recovery": { "type": "object", "properties": { "max_data_loss_hours": { "type": "number", "minimum": 0 }, "max_restore_hours": { "type": "number", "exclusiveMinimum": 0 } }, "required": ["max_data_loss_hours", "max_restore_hours"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:max_data_loss_hours|max_restore_hours)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "limits": { "type": "object", "properties": { "longest_request_seconds": { "type": "integer", "minimum": 1 }, "memory_mb": { "type": "integer", "minimum": 1 }, "outbound_internet": { "type": "boolean" } }, "required": ["longest_request_seconds", "memory_mb", "outbound_internet"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:longest_request_seconds|memory_mb|outbound_internet)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } }, "previews": { "type": "object", "properties": { "wanted": { "type": "boolean" }, "data": { "const": "separate-database" } }, "required": ["wanted", "data"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "patternProperties": { "^(?!(?:wanted|data)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } } }, "required": ["schema_version", "tool", "image", "processes", "health", "config", "postgres", "sign_in", "access", "residency", "data_risk", "recovery", "limits", "previews"], "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" }, "allOf": [{ "if": { "properties": { "jobs": { "properties": { "runner": { "const": "worker" } }, "required": ["runner"] } }, "required": ["jobs"] }, "then": { "properties": { "processes": { "required": ["worker"], "properties": { "worker": { "type": "object" } } } } } }, { "if": { "properties": { "sign_in": { "properties": { "outsiders": { "const": "email-link" } }, "required": ["outsiders"] } }, "required": ["sign_in"] }, "then": { "required": ["email"] } }, { "if": { "properties": { "access": { "enum": ["private", "invitation"] } }, "required": ["access"] }, "then": { "properties": { "files": { "properties": { "buckets": { "items": { "properties": { "private": { "const": true } } } } } } } } }, { "if": { "properties": { "sign_in": { "anyOf": [{ "properties": { "staff": { "type": "object" } }, "required": ["staff"] }, { "properties": { "outsiders": { "const": "email-link" } }, "required": ["outsiders"] }] } }, "required": ["sign_in"] }, "then": { "properties": { "sign_in": { "properties": { "configuration": { "required": ["AUTH_BASE_URL", "AUTH_SECRET_FILE", "AUTH_DATABASE_URL", "STAFF_PROVIDER"] }, "secret_files": { "allOf": [{ "contains": { "properties": { "name": { "const": "AUTH_SECRET_FILE" }, "required_when": { "const": "always" } }, "required": ["name", "required_when"] } }, { "contains": { "properties": { "name": { "const": "STAFF_CLIENT_SECRET_FILE" }, "required_when": { "const": "staff" } }, "required": ["name", "required_when"] } }, { "contains": { "properties": { "name": { "const": "SMTP_PASSWORD_FILE" }, "required_when": { "const": "smtp-auth" } }, "required": ["name", "required_when"] } }] } }, "required": ["staff_provider", "public_origin_env", "configuration", "secret_files", "host_setup"] }, "config": { "allOf": [{ "contains": { "properties": { "name": { "const": "AUTH_BASE_URL" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "AUTH_SECRET_FILE" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "AUTH_DATABASE_URL" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "STAFF_PROVIDER" } }, "required": ["name"] } }] }, "postgres": { "required": ["sign_in"], "properties": { "roles": { "required": ["auth"] } } } } } }, { "if": { "properties": { "sign_in": { "properties": { "outsiders": { "const": "email-link" } }, "required": ["outsiders"] } }, "required": ["sign_in"] }, "then": { "properties": { "sign_in": { "properties": { "configuration": { "required": ["SMTP_HOST", "SMTP_PORT", "SMTP_FROM", "SMTP_USER", "SMTP_PASSWORD_FILE"] } }, "required": ["email_link"] }, "config": { "allOf": [{ "contains": { "properties": { "name": { "const": "SMTP_HOST" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "SMTP_PORT" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "SMTP_FROM" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "SMTP_USER" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "SMTP_PASSWORD_FILE" } }, "required": ["name"] } }] } } } }, { "if": { "properties": { "sign_in": { "properties": { "staff": { "type": "object" } }, "required": ["staff"] } }, "required": ["sign_in"] }, "then": { "properties": { "sign_in": { "properties": { "configuration": { "required": ["STAFF_ISSUER", "STAFF_CLIENT_ID", "STAFF_CLIENT_SECRET_FILE"] } }, "required": [] }, "config": { "allOf": [{ "contains": { "properties": { "name": { "const": "STAFF_ISSUER" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "STAFF_CLIENT_ID" } }, "required": ["name"] } }, { "contains": { "properties": { "name": { "const": "STAFF_CLIENT_SECRET_FILE" } }, "required": ["name"] } }] } } } }, { "if": { "properties": { "sign_in": { "properties": { "staff": { "type": "object", "properties": { "provider": { "const": "entra" } }, "required": ["provider"] } }, "required": ["staff"] } }, "required": ["sign_in"] }, "then": { "properties": { "sign_in": { "properties": { "configuration": { "required": ["MICROSOFT_TENANT_ID"] } } }, "config": { "allOf": [{ "contains": { "properties": { "name": { "const": "MICROSOFT_TENANT_ID" } }, "required": ["name"] } }] } } } }, { "if": { "properties": { "sign_in": { "properties": { "staff": { "type": "object", "properties": { "provider": { "const": "google" } }, "required": ["provider"] } }, "required": ["staff"] } }, "required": ["sign_in"] }, "then": { "properties": { "sign_in": { "properties": { "configuration": { "required": ["GOOGLE_WORKSPACE_DOMAIN"] } } }, "config": { "allOf": [{ "contains": { "properties": { "name": { "const": "GOOGLE_WORKSPACE_DOMAIN" } }, "required": ["name"] } }] } } } }], "$id": "https://github.com/gwpicard/ai-build-kit/hosting/handover.schema.json", "$defs": { "reference": { "type": "string", "maxLength": 512, "pattern": "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$", "description": "A repository path or HTTPS address without credentials, query, fragment, percent encoding or copied key material. Use an evidence file path instead of a signed address.", "allOf": [{ "not": { "pattern": "(?:[a-zA-Z][a-zA-Z0-9+.-]*://[^/\\s?#]*@|-----[bB][eE][gG][iI][nN]|(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[sS][iI][gG]|[kK][eE][yY])\\s*=|(?:AKIA|ASIA)[A-Z0-9]{16}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_-]{20,})" } }] }, "path": { "type": "string", "pattern": "^(?!.*(?:^|/)\\.\\.(?:/|$))[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "request": { "oneOf": [{ "type": "object", "properties": { "action": { "const": "preview" }, "tool": { "type": "string", "pattern": "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "handover": { "$ref": "#/$defs/path" }, "branch": { "type": "string", "pattern": "^(?!.*\\.\\.)[A-Za-z0-9_][A-Za-z0-9_./-]*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "commit": { "$ref": "#/$defs/commit" }, "migration": { "type": "boolean", "default": false, "description": "True when this change carries a database migration. Omission declares no migration; callers should set this explicitly after checking the change." } }, "required": ["action", "tool", "handover", "branch", "commit"], "additionalProperties": false, "description": "Make an isolated preview of this branch at this commit and return its address and evidence reference." }, { "type": "object", "properties": { "action": { "const": "logs" }, "tool": { "type": "string", "pattern": "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "handover": { "$ref": "#/$defs/path" }, "minutes": { "type": "integer", "minimum": 1, "maximum": 1440 } }, "required": ["action", "tool", "handover", "minutes"], "additionalProperties": false, "description": "Return recent redacted logs for the named tool, covering the requested number of minutes." }, { "type": "object", "properties": { "action": { "const": "health" }, "tool": { "type": "string", "pattern": "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "handover": { "$ref": "#/$defs/path" } }, "required": ["action", "tool", "handover"], "additionalProperties": false, "description": "Check the running tool and return its result and evidence reference." }, { "type": "object", "properties": { "action": { "const": "release" }, "tool": { "type": "string", "pattern": "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "handover": { "$ref": "#/$defs/path" }, "commit": { "$ref": "#/$defs/commit" }, "migration": { "type": "boolean", "default": false, "description": "True when this change carries a database migration. Omission declares no migration; callers should set this explicitly after checking the change." } }, "required": ["action", "tool", "handover", "commit"], "additionalProperties": false, "description": "Put this merged commit live after the host side obtains the required approval and rehearses its migration." }], "description": "The four requests to AI Host Kit. A request is intent, not approval. The host owns execution and writes its own records; the build kit never writes host-record.json." }, "response": { "description": "A result echoes its request action and, for preview and release, commit and migration (false if omitted on the request). Validate the request first, then constrain this schema with const values from that request for those fields. Draft 2020-12 cannot compare values across separate documents; this schema alone validates the result shape, not the binding. All statuses require the same binding fields. Only release may be held, with one fixed reason. Results are transient and do not belong in handover.json or host-record.json.", "oneOf": [{ "type": "object", "properties": { "action": { "const": "preview" }, "status": { "enum": ["passed", "failed", "could-not-check"] }, "location": { "$ref": "#/$defs/reference" }, "evidence": { "$ref": "#/$defs/reference" }, "commit": { "$ref": "#/$defs/commit" }, "migration": { "type": "boolean" }, "rehearsal": { "$ref": "#/$defs/rehearsal" } }, "required": ["action", "status", "evidence", "commit", "migration", "rehearsal"], "additionalProperties": false, "allOf": [{ "if": { "properties": { "migration": { "const": true } }, "required": ["migration"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "enum": ["passed", "failed", "could-not-check"] } } } } }, "else": { "properties": { "rehearsal": { "properties": { "status": { "const": "not-needed" } } } } } }, { "if": { "properties": { "status": { "const": "passed" } }, "required": ["status"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "enum": ["passed", "not-needed"] } } } } } }] }, { "type": "object", "properties": { "action": { "const": "logs" }, "status": { "enum": ["passed", "failed", "could-not-check"] }, "location": { "$ref": "#/$defs/reference" }, "evidence": { "$ref": "#/$defs/reference" } }, "required": ["action", "status", "evidence"], "additionalProperties": false }, { "type": "object", "properties": { "action": { "const": "health" }, "status": { "enum": ["passed", "failed", "could-not-check"] }, "location": { "$ref": "#/$defs/reference" }, "evidence": { "$ref": "#/$defs/reference" }, "running_commit": { "anyOf": [{ "$ref": "#/$defs/commit" }, { "type": "null" }], "description": "The full commit reported by the running tool, or null when it cannot be read. This may differ from the requested commit." } }, "required": ["action", "status", "evidence", "running_commit"], "additionalProperties": false }, { "type": "object", "properties": { "action": { "const": "release" }, "status": { "enum": ["passed", "failed", "could-not-check", "held"] }, "location": { "$ref": "#/$defs/reference" }, "evidence": { "$ref": "#/$defs/reference" }, "commit": { "$ref": "#/$defs/commit" }, "migration": { "type": "boolean" }, "rehearsal": { "$ref": "#/$defs/rehearsal" }, "running_commit": { "anyOf": [{ "$ref": "#/$defs/commit" }, { "type": "null" }], "description": "The full commit reported by the running tool, or null when it cannot be read. This may differ from the requested commit." }, "reason": { "enum": ["awaiting-approval", "rehearsal-failed", "rehearsal-could-not-check", "health-failed", "health-could-not-check"] } }, "required": ["action", "status", "evidence", "commit", "migration", "running_commit", "rehearsal"], "additionalProperties": false, "allOf": [{ "if": { "properties": { "migration": { "const": true } }, "required": ["migration"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "enum": ["passed", "failed", "could-not-check"] } } } } }, "else": { "properties": { "rehearsal": { "properties": { "status": { "const": "not-needed" } } } } } }, { "if": { "properties": { "status": { "const": "held" } }, "required": ["status"] }, "then": { "required": ["reason"] }, "else": { "properties": { "reason": false } } }, { "if": { "properties": { "status": { "const": "passed" } }, "required": ["status"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "enum": ["passed", "not-needed"] } } } } } }, { "if": { "properties": { "reason": { "const": "rehearsal-failed" } }, "required": ["reason"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "const": "failed" } } } } } }, { "if": { "properties": { "reason": { "const": "rehearsal-could-not-check" } }, "required": ["reason"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "const": "could-not-check" } } } } } }] }] }, "credentialFreeValue": { "description": "Extension values contain no URLs or recognisable key material, and extension keys cannot name secrets. Arbitrary secrets can resemble ordinary prose.", "anyOf": [{ "$ref": "#/$defs/freeText" }, { "type": "object", "propertyNames": { "allOf": [{ "$ref": "#/$defs/freeText" }, { "not": { "pattern": "(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL])" } }], "pattern": "^[a-z][a-z0-9_]{0,63}$" }, "additionalProperties": { "$ref": "#/$defs/credentialFreeValue" } }, { "type": "array", "items": { "$ref": "#/$defs/credentialFreeValue" } }, { "type": ["number", "boolean", "null"] }] }, "freeText": { "type": "string", "not": { "pattern": "(?:[a-zA-Z][a-zA-Z0-9+.-]*://[^/\\s?#]*@|-----[bB][eE][gG][iI][nN]|(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[sS][iI][gG]|[kK][eE][yY])\\s*=|(?:AKIA|ASIA)[A-Z0-9]{16}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_-]{20,})|[A-Za-z][A-Za-z0-9+.-]*://" } }, "commit": { "type": "string", "minLength": 40, "maxLength": 40, "pattern": "^[a-f0-9]{40}$", "allOf": [{ "$ref": "#/$defs/freeText" }] }, "rehearsal": { "type": "object", "properties": { "status": { "enum": ["passed", "failed", "not-needed", "could-not-check"] }, "evidence": { "$ref": "#/$defs/reference" } }, "required": ["status", "evidence"], "additionalProperties": false, "description": "Every preview and release result reports the database rehearsal outcome for this commit, with an evidence reference. With no migration, the outcome is not-needed; with a migration, not-needed is refused. A passed result requires a passed or not-needed rehearsal. Evidence accepts the same credential-free HTTPS addresses or repository paths as other reference fields. Reverting code does not reverse database changes." } }, "patternProperties": { "^(?!(?:schema_version|tool|image|processes|health|config|postgres|files|email|jobs|sign_in|ai|access|residency|data_risk|recovery|limits|previews)$).*(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[pP][aA][sS][sS][wW][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[kK][eE][yY]|[cC][rR][eE][dD][eE][nN][tT][iI][aA][lL]).*": false }, "propertyNames": { "$ref": "#/$defs/freeText", "pattern": "^[a-z][a-z0-9_]{0,63}$" } };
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
  if (data && typeof data == "object" && !Array.isArray(data)) {
    if (data.schema_version === void 0) {
      const err121 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "schema_version" }, message: "must have required property 'schema_version'" };
      if (vErrors === null) {
        vErrors = [err121];
      } else {
        vErrors.push(err121);
      }
      errors++;
    }
    if (data.tool === void 0) {
      const err122 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "tool" }, message: "must have required property 'tool'" };
      if (vErrors === null) {
        vErrors = [err122];
      } else {
        vErrors.push(err122);
      }
      errors++;
    }
    if (data.image === void 0) {
      const err123 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "image" }, message: "must have required property 'image'" };
      if (vErrors === null) {
        vErrors = [err123];
      } else {
        vErrors.push(err123);
      }
      errors++;
    }
    if (data.processes === void 0) {
      const err124 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "processes" }, message: "must have required property 'processes'" };
      if (vErrors === null) {
        vErrors = [err124];
      } else {
        vErrors.push(err124);
      }
      errors++;
    }
    if (data.health === void 0) {
      const err125 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "health" }, message: "must have required property 'health'" };
      if (vErrors === null) {
        vErrors = [err125];
      } else {
        vErrors.push(err125);
      }
      errors++;
    }
    if (data.config === void 0) {
      const err126 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "config" }, message: "must have required property 'config'" };
      if (vErrors === null) {
        vErrors = [err126];
      } else {
        vErrors.push(err126);
      }
      errors++;
    }
    if (data.postgres === void 0) {
      const err127 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "postgres" }, message: "must have required property 'postgres'" };
      if (vErrors === null) {
        vErrors = [err127];
      } else {
        vErrors.push(err127);
      }
      errors++;
    }
    if (data.sign_in === void 0) {
      const err128 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "sign_in" }, message: "must have required property 'sign_in'" };
      if (vErrors === null) {
        vErrors = [err128];
      } else {
        vErrors.push(err128);
      }
      errors++;
    }
    if (data.access === void 0) {
      const err129 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "access" }, message: "must have required property 'access'" };
      if (vErrors === null) {
        vErrors = [err129];
      } else {
        vErrors.push(err129);
      }
      errors++;
    }
    if (data.residency === void 0) {
      const err130 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "residency" }, message: "must have required property 'residency'" };
      if (vErrors === null) {
        vErrors = [err130];
      } else {
        vErrors.push(err130);
      }
      errors++;
    }
    if (data.data_risk === void 0) {
      const err131 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "data_risk" }, message: "must have required property 'data_risk'" };
      if (vErrors === null) {
        vErrors = [err131];
      } else {
        vErrors.push(err131);
      }
      errors++;
    }
    if (data.recovery === void 0) {
      const err132 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "recovery" }, message: "must have required property 'recovery'" };
      if (vErrors === null) {
        vErrors = [err132];
      } else {
        vErrors.push(err132);
      }
      errors++;
    }
    if (data.limits === void 0) {
      const err133 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "limits" }, message: "must have required property 'limits'" };
      if (vErrors === null) {
        vErrors = [err133];
      } else {
        vErrors.push(err133);
      }
      errors++;
    }
    if (data.previews === void 0) {
      const err134 = { instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: "previews" }, message: "must have required property 'previews'" };
      if (vErrors === null) {
        vErrors = [err134];
      } else {
        vErrors.push(err134);
      }
      errors++;
    }
    for (const key0 in data) {
      const _errs154 = errors;
      if (typeof key0 !== "string") {
        const err135 = { instancePath, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key0 };
        if (vErrors === null) {
          vErrors = [err135];
        } else {
          vErrors.push(err135);
        }
        errors++;
      }
      const _errs157 = errors;
      const _errs158 = errors;
      if (typeof key0 === "string") {
        if (!pattern4.test(key0)) {
          const err136 = {};
          if (vErrors === null) {
            vErrors = [err136];
          } else {
            vErrors.push(err136);
          }
          errors++;
        }
      }
      var valid88 = _errs158 === errors;
      if (valid88) {
        const err137 = { instancePath, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key0 };
        if (vErrors === null) {
          vErrors = [err137];
        } else {
          vErrors.push(err137);
        }
        errors++;
      } else {
        errors = _errs157;
        if (vErrors !== null) {
          if (_errs157) {
            vErrors.length = _errs157;
          } else {
            vErrors = null;
          }
        }
      }
      if (typeof key0 === "string") {
        if (!pattern5.test(key0)) {
          const err138 = { instancePath, schemaPath: "#/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key0 };
          if (vErrors === null) {
            vErrors = [err138];
          } else {
            vErrors.push(err138);
          }
          errors++;
        }
      }
      var valid86 = _errs154 === errors;
      if (!valid86) {
        const err139 = { instancePath, schemaPath: "#/propertyNames", keyword: "propertyNames", params: { propertyName: key0 }, message: "property name must be valid" };
        if (vErrors === null) {
          vErrors = [err139];
        } else {
          vErrors.push(err139);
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
      let data80 = data.schema_version;
      if (typeof data80 !== "string") {
        const err140 = { instancePath: instancePath + "/schema_version", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        if (vErrors === null) {
          vErrors = [err140];
        } else {
          vErrors.push(err140);
        }
        errors++;
      }
      const _errs166 = errors;
      const _errs167 = errors;
      if (typeof data80 === "string") {
        if (!pattern4.test(data80)) {
          const err141 = {};
          if (vErrors === null) {
            vErrors = [err141];
          } else {
            vErrors.push(err141);
          }
          errors++;
        }
      }
      var valid93 = _errs167 === errors;
      if (valid93) {
        const err142 = { instancePath: instancePath + "/schema_version", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
        if (vErrors === null) {
          vErrors = [err142];
        } else {
          vErrors.push(err142);
        }
        errors++;
      } else {
        errors = _errs166;
        if (vErrors !== null) {
          if (_errs166) {
            vErrors.length = _errs166;
          } else {
            vErrors = null;
          }
        }
      }
      if (typeof data80 === "string") {
        if (!pattern12.test(data80)) {
          const err143 = { instancePath: instancePath + "/schema_version", schemaPath: "#/properties/schema_version/pattern", keyword: "pattern", params: { pattern: "^1\\.(0|[1-9][0-9]*)$" }, message: 'must match pattern "^1\\.(0|[1-9][0-9]*)$"' };
          if (vErrors === null) {
            vErrors = [err143];
          } else {
            vErrors.push(err143);
          }
          errors++;
        }
      } else {
        const err144 = { instancePath: instancePath + "/schema_version", schemaPath: "#/properties/schema_version/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        if (vErrors === null) {
          vErrors = [err144];
        } else {
          vErrors.push(err144);
        }
        errors++;
      }
    }
    if (data.tool !== void 0) {
      let data81 = data.tool;
      if (data81 && typeof data81 == "object" && !Array.isArray(data81)) {
        if (data81.name === void 0) {
          const err145 = { instancePath: instancePath + "/tool", schemaPath: "#/properties/tool/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
          if (vErrors === null) {
            vErrors = [err145];
          } else {
            vErrors.push(err145);
          }
          errors++;
        }
        if (data81.owner === void 0) {
          const err146 = { instancePath: instancePath + "/tool", schemaPath: "#/properties/tool/required", keyword: "required", params: { missingProperty: "owner" }, message: "must have required property 'owner'" };
          if (vErrors === null) {
            vErrors = [err146];
          } else {
            vErrors.push(err146);
          }
          errors++;
        }
        for (const key2 in data81) {
          const _errs170 = errors;
          if (typeof key2 !== "string") {
            const err147 = { instancePath: instancePath + "/tool", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key2 };
            if (vErrors === null) {
              vErrors = [err147];
            } else {
              vErrors.push(err147);
            }
            errors++;
          }
          const _errs173 = errors;
          const _errs174 = errors;
          if (typeof key2 === "string") {
            if (!pattern4.test(key2)) {
              const err148 = {};
              if (vErrors === null) {
                vErrors = [err148];
              } else {
                vErrors.push(err148);
              }
              errors++;
            }
          }
          var valid96 = _errs174 === errors;
          if (valid96) {
            const err149 = { instancePath: instancePath + "/tool", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key2 };
            if (vErrors === null) {
              vErrors = [err149];
            } else {
              vErrors.push(err149);
            }
            errors++;
          } else {
            errors = _errs173;
            if (vErrors !== null) {
              if (_errs173) {
                vErrors.length = _errs173;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key2 === "string") {
            if (!pattern5.test(key2)) {
              const err150 = { instancePath: instancePath + "/tool", schemaPath: "#/properties/tool/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key2 };
              if (vErrors === null) {
                vErrors = [err150];
              } else {
                vErrors.push(err150);
              }
              errors++;
            }
          }
          var valid94 = _errs170 === errors;
          if (!valid94) {
            const err151 = { instancePath: instancePath + "/tool", schemaPath: "#/properties/tool/propertyNames", keyword: "propertyNames", params: { propertyName: key2 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err151];
            } else {
              vErrors.push(err151);
            }
            errors++;
          }
        }
        for (const key3 in data81) {
          if (!(key3 === "name" || key3 === "owner" || key3 === "successor" || pattern15.test(key3))) {
            if (!validate21(data81[key3], { instancePath: instancePath + "/tool/" + key3.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data81, parentDataProperty: key3, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data81.name !== void 0) {
          let data83 = data81.name;
          if (typeof data83 !== "string") {
            const err152 = { instancePath: instancePath + "/tool/name", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err152];
            } else {
              vErrors.push(err152);
            }
            errors++;
          }
          const _errs182 = errors;
          const _errs183 = errors;
          if (typeof data83 === "string") {
            if (!pattern4.test(data83)) {
              const err153 = {};
              if (vErrors === null) {
                vErrors = [err153];
              } else {
                vErrors.push(err153);
              }
              errors++;
            }
          }
          var valid101 = _errs183 === errors;
          if (valid101) {
            const err154 = { instancePath: instancePath + "/tool/name", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err154];
            } else {
              vErrors.push(err154);
            }
            errors++;
          } else {
            errors = _errs182;
            if (vErrors !== null) {
              if (_errs182) {
                vErrors.length = _errs182;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data83 === "string") {
            if (func2(data83) < 1) {
              const err155 = { instancePath: instancePath + "/tool/name", schemaPath: "#/properties/tool/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err155];
              } else {
                vErrors.push(err155);
              }
              errors++;
            }
            if (!pattern17.test(data83)) {
              const err156 = { instancePath: instancePath + "/tool/name", schemaPath: "#/properties/tool/properties/name/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$" }, message: 'must match pattern "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$"' };
              if (vErrors === null) {
                vErrors = [err156];
              } else {
                vErrors.push(err156);
              }
              errors++;
            }
          } else {
            const err157 = { instancePath: instancePath + "/tool/name", schemaPath: "#/properties/tool/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err157];
            } else {
              vErrors.push(err157);
            }
            errors++;
          }
        }
        if (data81.owner !== void 0) {
          let data84 = data81.owner;
          if (typeof data84 !== "string") {
            const err158 = { instancePath: instancePath + "/tool/owner", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err158];
            } else {
              vErrors.push(err158);
            }
            errors++;
          }
          const _errs189 = errors;
          const _errs190 = errors;
          if (typeof data84 === "string") {
            if (!pattern4.test(data84)) {
              const err159 = {};
              if (vErrors === null) {
                vErrors = [err159];
              } else {
                vErrors.push(err159);
              }
              errors++;
            }
          }
          var valid104 = _errs190 === errors;
          if (valid104) {
            const err160 = { instancePath: instancePath + "/tool/owner", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err160];
            } else {
              vErrors.push(err160);
            }
            errors++;
          } else {
            errors = _errs189;
            if (vErrors !== null) {
              if (_errs189) {
                vErrors.length = _errs189;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data84 === "string") {
            if (func2(data84) < 1) {
              const err161 = { instancePath: instancePath + "/tool/owner", schemaPath: "#/properties/tool/properties/owner/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err161];
              } else {
                vErrors.push(err161);
              }
              errors++;
            }
          } else {
            const err162 = { instancePath: instancePath + "/tool/owner", schemaPath: "#/properties/tool/properties/owner/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err162];
            } else {
              vErrors.push(err162);
            }
            errors++;
          }
        }
        if (data81.successor !== void 0) {
          let data85 = data81.successor;
          if (typeof data85 !== "string") {
            const err163 = { instancePath: instancePath + "/tool/successor", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err163];
            } else {
              vErrors.push(err163);
            }
            errors++;
          }
          const _errs196 = errors;
          const _errs197 = errors;
          if (typeof data85 === "string") {
            if (!pattern4.test(data85)) {
              const err164 = {};
              if (vErrors === null) {
                vErrors = [err164];
              } else {
                vErrors.push(err164);
              }
              errors++;
            }
          }
          var valid107 = _errs197 === errors;
          if (valid107) {
            const err165 = { instancePath: instancePath + "/tool/successor", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err165];
            } else {
              vErrors.push(err165);
            }
            errors++;
          } else {
            errors = _errs196;
            if (vErrors !== null) {
              if (_errs196) {
                vErrors.length = _errs196;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data85 === "string") {
            if (func2(data85) < 1) {
              const err166 = { instancePath: instancePath + "/tool/successor", schemaPath: "#/properties/tool/properties/successor/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err166];
              } else {
                vErrors.push(err166);
              }
              errors++;
            }
          } else {
            const err167 = { instancePath: instancePath + "/tool/successor", schemaPath: "#/properties/tool/properties/successor/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err167];
            } else {
              vErrors.push(err167);
            }
            errors++;
          }
        }
        for (const key4 in data81) {
          if (pattern15.test(key4)) {
            const err168 = { instancePath: instancePath + "/tool/" + key4.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/tool/patternProperties/%5E(%3F!(%3F%3Aname%7Cowner%7Csuccessor)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err168];
            } else {
              vErrors.push(err168);
            }
            errors++;
          }
        }
      } else {
        const err169 = { instancePath: instancePath + "/tool", schemaPath: "#/properties/tool/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err169];
        } else {
          vErrors.push(err169);
        }
        errors++;
      }
    }
    if (data.image !== void 0) {
      let data87 = data.image;
      if (data87 && typeof data87 == "object" && !Array.isArray(data87)) {
        if (data87.dockerfile === void 0) {
          const err170 = { instancePath: instancePath + "/image", schemaPath: "#/properties/image/required", keyword: "required", params: { missingProperty: "dockerfile" }, message: "must have required property 'dockerfile'" };
          if (vErrors === null) {
            vErrors = [err170];
          } else {
            vErrors.push(err170);
          }
          errors++;
        }
        for (const key5 in data87) {
          const _errs200 = errors;
          if (typeof key5 !== "string") {
            const err171 = { instancePath: instancePath + "/image", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key5 };
            if (vErrors === null) {
              vErrors = [err171];
            } else {
              vErrors.push(err171);
            }
            errors++;
          }
          const _errs203 = errors;
          const _errs204 = errors;
          if (typeof key5 === "string") {
            if (!pattern4.test(key5)) {
              const err172 = {};
              if (vErrors === null) {
                vErrors = [err172];
              } else {
                vErrors.push(err172);
              }
              errors++;
            }
          }
          var valid111 = _errs204 === errors;
          if (valid111) {
            const err173 = { instancePath: instancePath + "/image", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key5 };
            if (vErrors === null) {
              vErrors = [err173];
            } else {
              vErrors.push(err173);
            }
            errors++;
          } else {
            errors = _errs203;
            if (vErrors !== null) {
              if (_errs203) {
                vErrors.length = _errs203;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key5 === "string") {
            if (!pattern5.test(key5)) {
              const err174 = { instancePath: instancePath + "/image", schemaPath: "#/properties/image/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key5 };
              if (vErrors === null) {
                vErrors = [err174];
              } else {
                vErrors.push(err174);
              }
              errors++;
            }
          }
          var valid109 = _errs200 === errors;
          if (!valid109) {
            const err175 = { instancePath: instancePath + "/image", schemaPath: "#/properties/image/propertyNames", keyword: "propertyNames", params: { propertyName: key5 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err175];
            } else {
              vErrors.push(err175);
            }
            errors++;
          }
        }
        for (const key6 in data87) {
          if (!(key6 === "dockerfile" || pattern23.test(key6))) {
            if (!validate21(data87[key6], { instancePath: instancePath + "/image/" + key6.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data87, parentDataProperty: key6, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data87.dockerfile !== void 0) {
          if (!validate25(data87.dockerfile, { instancePath: instancePath + "/image/dockerfile", parentData: data87, parentDataProperty: "dockerfile", rootData, dynamicAnchors })) {
            vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
            errors = vErrors.length;
          }
        }
        for (const key7 in data87) {
          if (pattern23.test(key7)) {
            const err176 = { instancePath: instancePath + "/image/" + key7.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/image/patternProperties/%5E(%3F!(%3F%3Adockerfile)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err176];
            } else {
              vErrors.push(err176);
            }
            errors++;
          }
        }
      } else {
        const err177 = { instancePath: instancePath + "/image", schemaPath: "#/properties/image/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err177];
        } else {
          vErrors.push(err177);
        }
        errors++;
      }
    }
    if (data.processes !== void 0) {
      let data91 = data.processes;
      if (data91 && typeof data91 == "object" && !Array.isArray(data91)) {
        if (data91.web === void 0) {
          const err178 = { instancePath: instancePath + "/processes", schemaPath: "#/properties/processes/required", keyword: "required", params: { missingProperty: "web" }, message: "must have required property 'web'" };
          if (vErrors === null) {
            vErrors = [err178];
          } else {
            vErrors.push(err178);
          }
          errors++;
        }
        if (data91.migrate === void 0) {
          const err179 = { instancePath: instancePath + "/processes", schemaPath: "#/properties/processes/required", keyword: "required", params: { missingProperty: "migrate" }, message: "must have required property 'migrate'" };
          if (vErrors === null) {
            vErrors = [err179];
          } else {
            vErrors.push(err179);
          }
          errors++;
        }
        for (const key8 in data91) {
          const _errs210 = errors;
          if (typeof key8 !== "string") {
            const err180 = { instancePath: instancePath + "/processes", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key8 };
            if (vErrors === null) {
              vErrors = [err180];
            } else {
              vErrors.push(err180);
            }
            errors++;
          }
          const _errs213 = errors;
          const _errs214 = errors;
          if (typeof key8 === "string") {
            if (!pattern4.test(key8)) {
              const err181 = {};
              if (vErrors === null) {
                vErrors = [err181];
              } else {
                vErrors.push(err181);
              }
              errors++;
            }
          }
          var valid117 = _errs214 === errors;
          if (valid117) {
            const err182 = { instancePath: instancePath + "/processes", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key8 };
            if (vErrors === null) {
              vErrors = [err182];
            } else {
              vErrors.push(err182);
            }
            errors++;
          } else {
            errors = _errs213;
            if (vErrors !== null) {
              if (_errs213) {
                vErrors.length = _errs213;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key8 === "string") {
            if (!pattern5.test(key8)) {
              const err183 = { instancePath: instancePath + "/processes", schemaPath: "#/properties/processes/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key8 };
              if (vErrors === null) {
                vErrors = [err183];
              } else {
                vErrors.push(err183);
              }
              errors++;
            }
          }
          var valid115 = _errs210 === errors;
          if (!valid115) {
            const err184 = { instancePath: instancePath + "/processes", schemaPath: "#/properties/processes/propertyNames", keyword: "propertyNames", params: { propertyName: key8 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err184];
            } else {
              vErrors.push(err184);
            }
            errors++;
          }
        }
        for (const key9 in data91) {
          if (!(key9 === "web" || key9 === "worker" || key9 === "migrate" || pattern29.test(key9))) {
            if (!validate21(data91[key9], { instancePath: instancePath + "/processes/" + key9.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data91, parentDataProperty: key9, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data91.web !== void 0) {
          let data93 = data91.web;
          if (data93 && typeof data93 == "object" && !Array.isArray(data93)) {
            if (data93.command === void 0) {
              const err185 = { instancePath: instancePath + "/processes/web", schemaPath: "#/properties/processes/properties/web/required", keyword: "required", params: { missingProperty: "command" }, message: "must have required property 'command'" };
              if (vErrors === null) {
                vErrors = [err185];
              } else {
                vErrors.push(err185);
              }
              errors++;
            }
            if (data93.port === void 0) {
              const err186 = { instancePath: instancePath + "/processes/web", schemaPath: "#/properties/processes/properties/web/required", keyword: "required", params: { missingProperty: "port" }, message: "must have required property 'port'" };
              if (vErrors === null) {
                vErrors = [err186];
              } else {
                vErrors.push(err186);
              }
              errors++;
            }
            for (const key10 in data93) {
              const _errs219 = errors;
              if (typeof key10 !== "string") {
                const err187 = { instancePath: instancePath + "/processes/web", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key10 };
                if (vErrors === null) {
                  vErrors = [err187];
                } else {
                  vErrors.push(err187);
                }
                errors++;
              }
              const _errs222 = errors;
              const _errs223 = errors;
              if (typeof key10 === "string") {
                if (!pattern4.test(key10)) {
                  const err188 = {};
                  if (vErrors === null) {
                    vErrors = [err188];
                  } else {
                    vErrors.push(err188);
                  }
                  errors++;
                }
              }
              var valid122 = _errs223 === errors;
              if (valid122) {
                const err189 = { instancePath: instancePath + "/processes/web", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key10 };
                if (vErrors === null) {
                  vErrors = [err189];
                } else {
                  vErrors.push(err189);
                }
                errors++;
              } else {
                errors = _errs222;
                if (vErrors !== null) {
                  if (_errs222) {
                    vErrors.length = _errs222;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key10 === "string") {
                if (!pattern5.test(key10)) {
                  const err190 = { instancePath: instancePath + "/processes/web", schemaPath: "#/properties/processes/properties/web/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key10 };
                  if (vErrors === null) {
                    vErrors = [err190];
                  } else {
                    vErrors.push(err190);
                  }
                  errors++;
                }
              }
              var valid120 = _errs219 === errors;
              if (!valid120) {
                const err191 = { instancePath: instancePath + "/processes/web", schemaPath: "#/properties/processes/properties/web/propertyNames", keyword: "propertyNames", params: { propertyName: key10 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err191];
                } else {
                  vErrors.push(err191);
                }
                errors++;
              }
            }
            for (const key11 in data93) {
              if (!(key11 === "command" || key11 === "port" || pattern32.test(key11))) {
                if (!validate21(data93[key11], { instancePath: instancePath + "/processes/web/" + key11.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data93, parentDataProperty: key11, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data93.command !== void 0) {
              let data95 = data93.command;
              if (typeof data95 !== "string") {
                const err192 = { instancePath: instancePath + "/processes/web/command", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err192];
                } else {
                  vErrors.push(err192);
                }
                errors++;
              }
              const _errs231 = errors;
              const _errs232 = errors;
              if (typeof data95 === "string") {
                if (!pattern4.test(data95)) {
                  const err193 = {};
                  if (vErrors === null) {
                    vErrors = [err193];
                  } else {
                    vErrors.push(err193);
                  }
                  errors++;
                }
              }
              var valid127 = _errs232 === errors;
              if (valid127) {
                const err194 = { instancePath: instancePath + "/processes/web/command", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err194];
                } else {
                  vErrors.push(err194);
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
              if (typeof data95 === "string") {
                if (func2(data95) < 1) {
                  const err195 = { instancePath: instancePath + "/processes/web/command", schemaPath: "#/properties/processes/properties/web/properties/command/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err195];
                  } else {
                    vErrors.push(err195);
                  }
                  errors++;
                }
              } else {
                const err196 = { instancePath: instancePath + "/processes/web/command", schemaPath: "#/properties/processes/properties/web/properties/command/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err196];
                } else {
                  vErrors.push(err196);
                }
                errors++;
              }
            }
            if (data93.port !== void 0) {
              let data96 = data93.port;
              if (!(typeof data96 == "number" && (!(data96 % 1) && !isNaN(data96)) && isFinite(data96))) {
                const err197 = { instancePath: instancePath + "/processes/web/port", schemaPath: "#/properties/processes/properties/web/properties/port/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                if (vErrors === null) {
                  vErrors = [err197];
                } else {
                  vErrors.push(err197);
                }
                errors++;
              }
              if (typeof data96 == "number" && isFinite(data96)) {
                if (data96 > 65535 || isNaN(data96)) {
                  const err198 = { instancePath: instancePath + "/processes/web/port", schemaPath: "#/properties/processes/properties/web/properties/port/maximum", keyword: "maximum", params: { comparison: "<=", limit: 65535 }, message: "must be <= 65535" };
                  if (vErrors === null) {
                    vErrors = [err198];
                  } else {
                    vErrors.push(err198);
                  }
                  errors++;
                }
                if (data96 < 1 || isNaN(data96)) {
                  const err199 = { instancePath: instancePath + "/processes/web/port", schemaPath: "#/properties/processes/properties/web/properties/port/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                  if (vErrors === null) {
                    vErrors = [err199];
                  } else {
                    vErrors.push(err199);
                  }
                  errors++;
                }
              }
            }
            for (const key12 in data93) {
              if (pattern32.test(key12)) {
                const err200 = { instancePath: instancePath + "/processes/web/" + key12.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/processes/properties/web/patternProperties/%5E(%3F!(%3F%3Acommand%7Cport)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err200];
                } else {
                  vErrors.push(err200);
                }
                errors++;
              }
            }
          } else {
            const err201 = { instancePath: instancePath + "/processes/web", schemaPath: "#/properties/processes/properties/web/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err201];
            } else {
              vErrors.push(err201);
            }
            errors++;
          }
        }
        if (data91.worker !== void 0) {
          let data98 = data91.worker;
          const _errs236 = errors;
          let valid129 = false;
          const _errs237 = errors;
          if (data98 && typeof data98 == "object" && !Array.isArray(data98)) {
            if (data98.command === void 0) {
              const err202 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/properties/processes/properties/worker/anyOf/0/required", keyword: "required", params: { missingProperty: "command" }, message: "must have required property 'command'" };
              if (vErrors === null) {
                vErrors = [err202];
              } else {
                vErrors.push(err202);
              }
              errors++;
            }
            for (const key13 in data98) {
              const _errs239 = errors;
              if (typeof key13 !== "string") {
                const err203 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key13 };
                if (vErrors === null) {
                  vErrors = [err203];
                } else {
                  vErrors.push(err203);
                }
                errors++;
              }
              const _errs242 = errors;
              const _errs243 = errors;
              if (typeof key13 === "string") {
                if (!pattern4.test(key13)) {
                  const err204 = {};
                  if (vErrors === null) {
                    vErrors = [err204];
                  } else {
                    vErrors.push(err204);
                  }
                  errors++;
                }
              }
              var valid132 = _errs243 === errors;
              if (valid132) {
                const err205 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key13 };
                if (vErrors === null) {
                  vErrors = [err205];
                } else {
                  vErrors.push(err205);
                }
                errors++;
              } else {
                errors = _errs242;
                if (vErrors !== null) {
                  if (_errs242) {
                    vErrors.length = _errs242;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key13 === "string") {
                if (!pattern5.test(key13)) {
                  const err206 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/properties/processes/properties/worker/anyOf/0/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key13 };
                  if (vErrors === null) {
                    vErrors = [err206];
                  } else {
                    vErrors.push(err206);
                  }
                  errors++;
                }
              }
              var valid130 = _errs239 === errors;
              if (!valid130) {
                const err207 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/properties/processes/properties/worker/anyOf/0/propertyNames", keyword: "propertyNames", params: { propertyName: key13 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err207];
                } else {
                  vErrors.push(err207);
                }
                errors++;
              }
            }
            for (const key14 in data98) {
              if (!(key14 === "command" || pattern37.test(key14))) {
                if (!validate21(data98[key14], { instancePath: instancePath + "/processes/worker/" + key14.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data98, parentDataProperty: key14, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data98.command !== void 0) {
              let data100 = data98.command;
              if (typeof data100 !== "string") {
                const err208 = { instancePath: instancePath + "/processes/worker/command", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err208];
                } else {
                  vErrors.push(err208);
                }
                errors++;
              }
              const _errs251 = errors;
              const _errs252 = errors;
              if (typeof data100 === "string") {
                if (!pattern4.test(data100)) {
                  const err209 = {};
                  if (vErrors === null) {
                    vErrors = [err209];
                  } else {
                    vErrors.push(err209);
                  }
                  errors++;
                }
              }
              var valid137 = _errs252 === errors;
              if (valid137) {
                const err210 = { instancePath: instancePath + "/processes/worker/command", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err210];
                } else {
                  vErrors.push(err210);
                }
                errors++;
              } else {
                errors = _errs251;
                if (vErrors !== null) {
                  if (_errs251) {
                    vErrors.length = _errs251;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data100 === "string") {
                if (func2(data100) < 1) {
                  const err211 = { instancePath: instancePath + "/processes/worker/command", schemaPath: "#/properties/processes/properties/worker/anyOf/0/properties/command/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err211];
                  } else {
                    vErrors.push(err211);
                  }
                  errors++;
                }
              } else {
                const err212 = { instancePath: instancePath + "/processes/worker/command", schemaPath: "#/properties/processes/properties/worker/anyOf/0/properties/command/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err212];
                } else {
                  vErrors.push(err212);
                }
                errors++;
              }
            }
            for (const key15 in data98) {
              if (pattern37.test(key15)) {
                const err213 = { instancePath: instancePath + "/processes/worker/" + key15.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/processes/properties/worker/anyOf/0/patternProperties/%5E(%3F!(%3F%3Acommand)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err213];
                } else {
                  vErrors.push(err213);
                }
                errors++;
              }
            }
          } else {
            const err214 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/properties/processes/properties/worker/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err214];
            } else {
              vErrors.push(err214);
            }
            errors++;
          }
          var _valid9 = _errs237 === errors;
          valid129 = valid129 || _valid9;
          const _errs253 = errors;
          if (data98 !== null) {
            const err215 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/properties/processes/properties/worker/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            if (vErrors === null) {
              vErrors = [err215];
            } else {
              vErrors.push(err215);
            }
            errors++;
          }
          var _valid9 = _errs253 === errors;
          valid129 = valid129 || _valid9;
          if (!valid129) {
            const err216 = { instancePath: instancePath + "/processes/worker", schemaPath: "#/properties/processes/properties/worker/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            if (vErrors === null) {
              vErrors = [err216];
            } else {
              vErrors.push(err216);
            }
            errors++;
          } else {
            errors = _errs236;
            if (vErrors !== null) {
              if (_errs236) {
                vErrors.length = _errs236;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (data91.migrate !== void 0) {
          let data102 = data91.migrate;
          if (data102 && typeof data102 == "object" && !Array.isArray(data102)) {
            if (data102.command === void 0) {
              const err217 = { instancePath: instancePath + "/processes/migrate", schemaPath: "#/properties/processes/properties/migrate/required", keyword: "required", params: { missingProperty: "command" }, message: "must have required property 'command'" };
              if (vErrors === null) {
                vErrors = [err217];
              } else {
                vErrors.push(err217);
              }
              errors++;
            }
            if (data102.when === void 0) {
              const err218 = { instancePath: instancePath + "/processes/migrate", schemaPath: "#/properties/processes/properties/migrate/required", keyword: "required", params: { missingProperty: "when" }, message: "must have required property 'when'" };
              if (vErrors === null) {
                vErrors = [err218];
              } else {
                vErrors.push(err218);
              }
              errors++;
            }
            for (const key16 in data102) {
              const _errs257 = errors;
              if (typeof key16 !== "string") {
                const err219 = { instancePath: instancePath + "/processes/migrate", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key16 };
                if (vErrors === null) {
                  vErrors = [err219];
                } else {
                  vErrors.push(err219);
                }
                errors++;
              }
              const _errs260 = errors;
              const _errs261 = errors;
              if (typeof key16 === "string") {
                if (!pattern4.test(key16)) {
                  const err220 = {};
                  if (vErrors === null) {
                    vErrors = [err220];
                  } else {
                    vErrors.push(err220);
                  }
                  errors++;
                }
              }
              var valid141 = _errs261 === errors;
              if (valid141) {
                const err221 = { instancePath: instancePath + "/processes/migrate", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key16 };
                if (vErrors === null) {
                  vErrors = [err221];
                } else {
                  vErrors.push(err221);
                }
                errors++;
              } else {
                errors = _errs260;
                if (vErrors !== null) {
                  if (_errs260) {
                    vErrors.length = _errs260;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key16 === "string") {
                if (!pattern5.test(key16)) {
                  const err222 = { instancePath: instancePath + "/processes/migrate", schemaPath: "#/properties/processes/properties/migrate/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key16 };
                  if (vErrors === null) {
                    vErrors = [err222];
                  } else {
                    vErrors.push(err222);
                  }
                  errors++;
                }
              }
              var valid139 = _errs257 === errors;
              if (!valid139) {
                const err223 = { instancePath: instancePath + "/processes/migrate", schemaPath: "#/properties/processes/properties/migrate/propertyNames", keyword: "propertyNames", params: { propertyName: key16 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err223];
                } else {
                  vErrors.push(err223);
                }
                errors++;
              }
            }
            for (const key17 in data102) {
              if (!(key17 === "command" || key17 === "when" || pattern42.test(key17))) {
                if (!validate21(data102[key17], { instancePath: instancePath + "/processes/migrate/" + key17.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data102, parentDataProperty: key17, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data102.command !== void 0) {
              let data104 = data102.command;
              if (typeof data104 !== "string") {
                const err224 = { instancePath: instancePath + "/processes/migrate/command", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err224];
                } else {
                  vErrors.push(err224);
                }
                errors++;
              }
              const _errs269 = errors;
              const _errs270 = errors;
              if (typeof data104 === "string") {
                if (!pattern4.test(data104)) {
                  const err225 = {};
                  if (vErrors === null) {
                    vErrors = [err225];
                  } else {
                    vErrors.push(err225);
                  }
                  errors++;
                }
              }
              var valid146 = _errs270 === errors;
              if (valid146) {
                const err226 = { instancePath: instancePath + "/processes/migrate/command", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err226];
                } else {
                  vErrors.push(err226);
                }
                errors++;
              } else {
                errors = _errs269;
                if (vErrors !== null) {
                  if (_errs269) {
                    vErrors.length = _errs269;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data104 === "string") {
                if (func2(data104) < 1) {
                  const err227 = { instancePath: instancePath + "/processes/migrate/command", schemaPath: "#/properties/processes/properties/migrate/properties/command/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err227];
                  } else {
                    vErrors.push(err227);
                  }
                  errors++;
                }
              } else {
                const err228 = { instancePath: instancePath + "/processes/migrate/command", schemaPath: "#/properties/processes/properties/migrate/properties/command/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err228];
                } else {
                  vErrors.push(err228);
                }
                errors++;
              }
            }
            if (data102.when !== void 0) {
              if ("before-release" !== data102.when) {
                const err229 = { instancePath: instancePath + "/processes/migrate/when", schemaPath: "#/properties/processes/properties/migrate/properties/when/const", keyword: "const", params: { allowedValue: "before-release" }, message: "must be equal to constant" };
                if (vErrors === null) {
                  vErrors = [err229];
                } else {
                  vErrors.push(err229);
                }
                errors++;
              }
            }
            for (const key18 in data102) {
              if (pattern42.test(key18)) {
                const err230 = { instancePath: instancePath + "/processes/migrate/" + key18.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/processes/properties/migrate/patternProperties/%5E(%3F!(%3F%3Acommand%7Cwhen)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err230];
                } else {
                  vErrors.push(err230);
                }
                errors++;
              }
            }
          } else {
            const err231 = { instancePath: instancePath + "/processes/migrate", schemaPath: "#/properties/processes/properties/migrate/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err231];
            } else {
              vErrors.push(err231);
            }
            errors++;
          }
        }
        for (const key19 in data91) {
          if (pattern29.test(key19)) {
            const err232 = { instancePath: instancePath + "/processes/" + key19.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/processes/patternProperties/%5E(%3F!(%3F%3Aweb%7Cworker%7Cmigrate)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err232];
            } else {
              vErrors.push(err232);
            }
            errors++;
          }
        }
      } else {
        const err233 = { instancePath: instancePath + "/processes", schemaPath: "#/properties/processes/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err233];
        } else {
          vErrors.push(err233);
        }
        errors++;
      }
    }
    if (data.health !== void 0) {
      let data108 = data.health;
      if (data108 && typeof data108 == "object" && !Array.isArray(data108)) {
        if (data108.path === void 0) {
          const err234 = { instancePath: instancePath + "/health", schemaPath: "#/properties/health/required", keyword: "required", params: { missingProperty: "path" }, message: "must have required property 'path'" };
          if (vErrors === null) {
            vErrors = [err234];
          } else {
            vErrors.push(err234);
          }
          errors++;
        }
        if (data108.checks === void 0) {
          const err235 = { instancePath: instancePath + "/health", schemaPath: "#/properties/health/required", keyword: "required", params: { missingProperty: "checks" }, message: "must have required property 'checks'" };
          if (vErrors === null) {
            vErrors = [err235];
          } else {
            vErrors.push(err235);
          }
          errors++;
        }
        if (data108.commit_env === void 0) {
          const err236 = { instancePath: instancePath + "/health", schemaPath: "#/properties/health/required", keyword: "required", params: { missingProperty: "commit_env" }, message: "must have required property 'commit_env'" };
          if (vErrors === null) {
            vErrors = [err236];
          } else {
            vErrors.push(err236);
          }
          errors++;
        }
        for (const key20 in data108) {
          const _errs274 = errors;
          if (typeof key20 !== "string") {
            const err237 = { instancePath: instancePath + "/health", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key20 };
            if (vErrors === null) {
              vErrors = [err237];
            } else {
              vErrors.push(err237);
            }
            errors++;
          }
          const _errs277 = errors;
          const _errs278 = errors;
          if (typeof key20 === "string") {
            if (!pattern4.test(key20)) {
              const err238 = {};
              if (vErrors === null) {
                vErrors = [err238];
              } else {
                vErrors.push(err238);
              }
              errors++;
            }
          }
          var valid151 = _errs278 === errors;
          if (valid151) {
            const err239 = { instancePath: instancePath + "/health", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key20 };
            if (vErrors === null) {
              vErrors = [err239];
            } else {
              vErrors.push(err239);
            }
            errors++;
          } else {
            errors = _errs277;
            if (vErrors !== null) {
              if (_errs277) {
                vErrors.length = _errs277;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key20 === "string") {
            if (!pattern5.test(key20)) {
              const err240 = { instancePath: instancePath + "/health", schemaPath: "#/properties/health/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key20 };
              if (vErrors === null) {
                vErrors = [err240];
              } else {
                vErrors.push(err240);
              }
              errors++;
            }
          }
          var valid149 = _errs274 === errors;
          if (!valid149) {
            const err241 = { instancePath: instancePath + "/health", schemaPath: "#/properties/health/propertyNames", keyword: "propertyNames", params: { propertyName: key20 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err241];
            } else {
              vErrors.push(err241);
            }
            errors++;
          }
        }
        for (const key21 in data108) {
          if (!(key21 === "path" || key21 === "checks" || key21 === "commit_env" || pattern48.test(key21))) {
            if (!validate21(data108[key21], { instancePath: instancePath + "/health/" + key21.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data108, parentDataProperty: key21, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data108.path !== void 0) {
          let data110 = data108.path;
          if (typeof data110 !== "string") {
            const err242 = { instancePath: instancePath + "/health/path", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err242];
            } else {
              vErrors.push(err242);
            }
            errors++;
          }
          const _errs286 = errors;
          const _errs287 = errors;
          if (typeof data110 === "string") {
            if (!pattern4.test(data110)) {
              const err243 = {};
              if (vErrors === null) {
                vErrors = [err243];
              } else {
                vErrors.push(err243);
              }
              errors++;
            }
          }
          var valid156 = _errs287 === errors;
          if (valid156) {
            const err244 = { instancePath: instancePath + "/health/path", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err244];
            } else {
              vErrors.push(err244);
            }
            errors++;
          } else {
            errors = _errs286;
            if (vErrors !== null) {
              if (_errs286) {
                vErrors.length = _errs286;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data110 === "string") {
            if (func2(data110) < 1) {
              const err245 = { instancePath: instancePath + "/health/path", schemaPath: "#/properties/health/properties/path/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err245];
              } else {
                vErrors.push(err245);
              }
              errors++;
            }
            if (!pattern50.test(data110)) {
              const err246 = { instancePath: instancePath + "/health/path", schemaPath: "#/properties/health/properties/path/pattern", keyword: "pattern", params: { pattern: "^/[^\\s?#]*$" }, message: 'must match pattern "^/[^\\s?#]*$"' };
              if (vErrors === null) {
                vErrors = [err246];
              } else {
                vErrors.push(err246);
              }
              errors++;
            }
          } else {
            const err247 = { instancePath: instancePath + "/health/path", schemaPath: "#/properties/health/properties/path/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err247];
            } else {
              vErrors.push(err247);
            }
            errors++;
          }
        }
        if (data108.checks !== void 0) {
          let data111 = data108.checks;
          if (Array.isArray(data111)) {
            if (data111.length < 1) {
              const err248 = { instancePath: instancePath + "/health/checks", schemaPath: "#/properties/health/properties/checks/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
              if (vErrors === null) {
                vErrors = [err248];
              } else {
                vErrors.push(err248);
              }
              errors++;
            }
            const len18 = data111.length;
            for (let i18 = 0; i18 < len18; i18++) {
              let data112 = data111[i18];
              if (typeof data112 !== "string") {
                const err249 = { instancePath: instancePath + "/health/checks/" + i18, schemaPath: "#/properties/health/properties/checks/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err249];
                } else {
                  vErrors.push(err249);
                }
                errors++;
              }
              if (!(data112 === "database" || data112 === "worker")) {
                const err250 = { instancePath: instancePath + "/health/checks/" + i18, schemaPath: "#/properties/health/properties/checks/items/enum", keyword: "enum", params: { allowedValues: schema31.properties.health.properties.checks.items.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err250];
                } else {
                  vErrors.push(err250);
                }
                errors++;
              }
              if (typeof data112 !== "string") {
                const err251 = { instancePath: instancePath + "/health/checks/" + i18, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err251];
                } else {
                  vErrors.push(err251);
                }
                errors++;
              }
              const _errs295 = errors;
              const _errs296 = errors;
              if (typeof data112 === "string") {
                if (!pattern4.test(data112)) {
                  const err252 = {};
                  if (vErrors === null) {
                    vErrors = [err252];
                  } else {
                    vErrors.push(err252);
                  }
                  errors++;
                }
              }
              var valid161 = _errs296 === errors;
              if (valid161) {
                const err253 = { instancePath: instancePath + "/health/checks/" + i18, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err253];
                } else {
                  vErrors.push(err253);
                }
                errors++;
              } else {
                errors = _errs295;
                if (vErrors !== null) {
                  if (_errs295) {
                    vErrors.length = _errs295;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
            const _errs297 = errors;
            const len19 = data111.length;
            for (let i19 = 0; i19 < len19; i19++) {
              const _errs298 = errors;
              if ("database" !== data111[i19]) {
                const err254 = { instancePath: instancePath + "/health/checks/" + i19, schemaPath: "#/properties/health/properties/checks/contains/const", keyword: "const", params: { allowedValue: "database" }, message: "must be equal to constant" };
                if (vErrors === null) {
                  vErrors = [err254];
                } else {
                  vErrors.push(err254);
                }
                errors++;
              }
              var valid162 = _errs298 === errors;
              if (valid162) {
                break;
              }
            }
            if (!valid162) {
              const err255 = { instancePath: instancePath + "/health/checks", schemaPath: "#/properties/health/properties/checks/contains", keyword: "contains", params: { minContains: 1 }, message: "must contain at least 1 valid item(s)" };
              if (vErrors === null) {
                vErrors = [err255];
              } else {
                vErrors.push(err255);
              }
              errors++;
            } else {
              errors = _errs297;
              if (vErrors !== null) {
                if (_errs297) {
                  vErrors.length = _errs297;
                } else {
                  vErrors = null;
                }
              }
            }
            let i20 = data111.length;
            let j0;
            if (i20 > 1) {
              const indices0 = {};
              for (; i20--; ) {
                let item0 = data111[i20];
                if (typeof item0 !== "string") {
                  continue;
                }
                if (typeof indices0[item0] == "number") {
                  j0 = indices0[item0];
                  const err256 = { instancePath: instancePath + "/health/checks", schemaPath: "#/properties/health/properties/checks/uniqueItems", keyword: "uniqueItems", params: { i: i20, j: j0 }, message: "must NOT have duplicate items (items ## " + j0 + " and " + i20 + " are identical)" };
                  if (vErrors === null) {
                    vErrors = [err256];
                  } else {
                    vErrors.push(err256);
                  }
                  errors++;
                  break;
                }
                indices0[item0] = i20;
              }
            }
          } else {
            const err257 = { instancePath: instancePath + "/health/checks", schemaPath: "#/properties/health/properties/checks/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            if (vErrors === null) {
              vErrors = [err257];
            } else {
              vErrors.push(err257);
            }
            errors++;
          }
        }
        if (data108.commit_env !== void 0) {
          let data114 = data108.commit_env;
          if (typeof data114 !== "string") {
            const err258 = { instancePath: instancePath + "/health/commit_env", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err258];
            } else {
              vErrors.push(err258);
            }
            errors++;
          }
          const _errs304 = errors;
          const _errs305 = errors;
          if (typeof data114 === "string") {
            if (!pattern4.test(data114)) {
              const err259 = {};
              if (vErrors === null) {
                vErrors = [err259];
              } else {
                vErrors.push(err259);
              }
              errors++;
            }
          }
          var valid166 = _errs305 === errors;
          if (valid166) {
            const err260 = { instancePath: instancePath + "/health/commit_env", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err260];
            } else {
              vErrors.push(err260);
            }
            errors++;
          } else {
            errors = _errs304;
            if (vErrors !== null) {
              if (_errs304) {
                vErrors.length = _errs304;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data114 === "string") {
            if (func2(data114) < 1) {
              const err261 = { instancePath: instancePath + "/health/commit_env", schemaPath: "#/properties/health/properties/commit_env/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err261];
              } else {
                vErrors.push(err261);
              }
              errors++;
            }
            if (!pattern53.test(data114)) {
              const err262 = { instancePath: instancePath + "/health/commit_env", schemaPath: "#/properties/health/properties/commit_env/pattern", keyword: "pattern", params: { pattern: "^[A-Z][A-Z0-9_]*$" }, message: 'must match pattern "^[A-Z][A-Z0-9_]*$"' };
              if (vErrors === null) {
                vErrors = [err262];
              } else {
                vErrors.push(err262);
              }
              errors++;
            }
          } else {
            const err263 = { instancePath: instancePath + "/health/commit_env", schemaPath: "#/properties/health/properties/commit_env/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err263];
            } else {
              vErrors.push(err263);
            }
            errors++;
          }
        }
        for (const key22 in data108) {
          if (pattern48.test(key22)) {
            const err264 = { instancePath: instancePath + "/health/" + key22.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/health/patternProperties/%5E(%3F!(%3F%3Apath%7Cchecks%7Ccommit_env)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err264];
            } else {
              vErrors.push(err264);
            }
            errors++;
          }
        }
      } else {
        const err265 = { instancePath: instancePath + "/health", schemaPath: "#/properties/health/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err265];
        } else {
          vErrors.push(err265);
        }
        errors++;
      }
    }
    if (data.config !== void 0) {
      let data116 = data.config;
      if (Array.isArray(data116)) {
        const len20 = data116.length;
        for (let i21 = 0; i21 < len20; i21++) {
          let data117 = data116[i21];
          const _errs311 = errors;
          let valid171 = true;
          const _errs312 = errors;
          if (data117 && typeof data117 == "object" && !Array.isArray(data117)) {
            let missing18;
            if (data117.kind === void 0 && (missing18 = "kind")) {
              const err266 = {};
              if (vErrors === null) {
                vErrors = [err266];
              } else {
                vErrors.push(err266);
              }
              errors++;
            } else {
              if (data117.kind !== void 0) {
                if ("secret" !== data117.kind) {
                  const err267 = {};
                  if (vErrors === null) {
                    vErrors = [err267];
                  } else {
                    vErrors.push(err267);
                  }
                  errors++;
                }
              }
            }
          }
          var _valid10 = _errs312 === errors;
          errors = _errs311;
          if (vErrors !== null) {
            if (_errs311) {
              vErrors.length = _errs311;
            } else {
              vErrors = null;
            }
          }
          if (_valid10) {
            const _errs314 = errors;
            if (data117 && typeof data117 == "object" && !Array.isArray(data117)) {
              if (data117.phase !== void 0) {
                if ("runtime" !== data117.phase) {
                  const err268 = { instancePath: instancePath + "/config/" + i21 + "/phase", schemaPath: "#/properties/config/items/allOf/0/then/properties/phase/const", keyword: "const", params: { allowedValue: "runtime" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err268];
                  } else {
                    vErrors.push(err268);
                  }
                  errors++;
                }
              }
            }
            var _valid10 = _errs314 === errors;
            valid171 = _valid10;
            if (valid171) {
              var props17 = {};
              props17.phase = true;
              props17.kind = true;
            }
          }
          if (!valid171) {
            const err269 = { instancePath: instancePath + "/config/" + i21, schemaPath: "#/properties/config/items/allOf/0/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
            if (vErrors === null) {
              vErrors = [err269];
            } else {
              vErrors.push(err269);
            }
            errors++;
          }
          const _errs317 = errors;
          let valid174 = true;
          const _errs318 = errors;
          if (data117 && typeof data117 == "object" && !Array.isArray(data117)) {
            let missing19;
            if (data117.name === void 0 && (missing19 = "name")) {
              const err270 = {};
              if (vErrors === null) {
                vErrors = [err270];
              } else {
                vErrors.push(err270);
              }
              errors++;
            } else {
              if (data117.name !== void 0) {
                let data120 = data117.name;
                if (!(data120 === "AUTH_DATABASE_URL" || data120 === "AUTH_SECRET_FILE" || data120 === "STAFF_CLIENT_SECRET_FILE" || data120 === "SMTP_PASSWORD_FILE" || data120 === "SMTP_USER")) {
                  const err271 = {};
                  if (vErrors === null) {
                    vErrors = [err271];
                  } else {
                    vErrors.push(err271);
                  }
                  errors++;
                }
              }
            }
          }
          var _valid11 = _errs318 === errors;
          errors = _errs317;
          if (vErrors !== null) {
            if (_errs317) {
              vErrors.length = _errs317;
            } else {
              vErrors = null;
            }
          }
          if (_valid11) {
            const _errs320 = errors;
            if (data117 && typeof data117 == "object" && !Array.isArray(data117)) {
              if (data117.kind !== void 0) {
                if ("secret" !== data117.kind) {
                  const err272 = { instancePath: instancePath + "/config/" + i21 + "/kind", schemaPath: "#/properties/config/items/allOf/1/then/properties/kind/const", keyword: "const", params: { allowedValue: "secret" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err272];
                  } else {
                    vErrors.push(err272);
                  }
                  errors++;
                }
              }
              if (data117.phase !== void 0) {
                if ("runtime" !== data117.phase) {
                  const err273 = { instancePath: instancePath + "/config/" + i21 + "/phase", schemaPath: "#/properties/config/items/allOf/1/then/properties/phase/const", keyword: "const", params: { allowedValue: "runtime" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err273];
                  } else {
                    vErrors.push(err273);
                  }
                  errors++;
                }
              }
            }
            var _valid11 = _errs320 === errors;
            valid174 = _valid11;
            if (valid174) {
              var props18 = {};
              props18.kind = true;
              props18.phase = true;
              props18.name = true;
            }
          }
          if (!valid174) {
            const err274 = { instancePath: instancePath + "/config/" + i21, schemaPath: "#/properties/config/items/allOf/1/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
            if (vErrors === null) {
              vErrors = [err274];
            } else {
              vErrors.push(err274);
            }
            errors++;
          }
          if (props17 !== true && props18 !== void 0) {
            if (props18 === true) {
              props17 = true;
            } else {
              props17 = props17 || {};
              Object.assign(props17, props18);
            }
          }
          if (data117 && typeof data117 == "object" && !Array.isArray(data117)) {
            if (data117.name === void 0) {
              const err275 = { instancePath: instancePath + "/config/" + i21, schemaPath: "#/properties/config/items/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
              if (vErrors === null) {
                vErrors = [err275];
              } else {
                vErrors.push(err275);
              }
              errors++;
            }
            if (data117.kind === void 0) {
              const err276 = { instancePath: instancePath + "/config/" + i21, schemaPath: "#/properties/config/items/required", keyword: "required", params: { missingProperty: "kind" }, message: "must have required property 'kind'" };
              if (vErrors === null) {
                vErrors = [err276];
              } else {
                vErrors.push(err276);
              }
              errors++;
            }
            if (data117.phase === void 0) {
              const err277 = { instancePath: instancePath + "/config/" + i21, schemaPath: "#/properties/config/items/required", keyword: "required", params: { missingProperty: "phase" }, message: "must have required property 'phase'" };
              if (vErrors === null) {
                vErrors = [err277];
              } else {
                vErrors.push(err277);
              }
              errors++;
            }
            if (data117.source === void 0) {
              const err278 = { instancePath: instancePath + "/config/" + i21, schemaPath: "#/properties/config/items/required", keyword: "required", params: { missingProperty: "source" }, message: "must have required property 'source'" };
              if (vErrors === null) {
                vErrors = [err278];
              } else {
                vErrors.push(err278);
              }
              errors++;
            }
            for (const key23 in data117) {
              if (!(key23 === "name" || key23 === "kind" || key23 === "phase" || key23 === "source" || key23 === "description")) {
                const err279 = { instancePath: instancePath + "/config/" + i21, schemaPath: "#/properties/config/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key23 }, message: "must NOT have additional properties" };
                if (vErrors === null) {
                  vErrors = [err279];
                } else {
                  vErrors.push(err279);
                }
                errors++;
              }
            }
            if (data117.name !== void 0) {
              let data123 = data117.name;
              if (typeof data123 !== "string") {
                const err280 = { instancePath: instancePath + "/config/" + i21 + "/name", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err280];
                } else {
                  vErrors.push(err280);
                }
                errors++;
              }
              const _errs329 = errors;
              const _errs330 = errors;
              if (typeof data123 === "string") {
                if (!pattern4.test(data123)) {
                  const err281 = {};
                  if (vErrors === null) {
                    vErrors = [err281];
                  } else {
                    vErrors.push(err281);
                  }
                  errors++;
                }
              }
              var valid180 = _errs330 === errors;
              if (valid180) {
                const err282 = { instancePath: instancePath + "/config/" + i21 + "/name", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err282];
                } else {
                  vErrors.push(err282);
                }
                errors++;
              } else {
                errors = _errs329;
                if (vErrors !== null) {
                  if (_errs329) {
                    vErrors.length = _errs329;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data123 === "string") {
                if (func2(data123) < 1) {
                  const err283 = { instancePath: instancePath + "/config/" + i21 + "/name", schemaPath: "#/properties/config/items/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err283];
                  } else {
                    vErrors.push(err283);
                  }
                  errors++;
                }
                if (!pattern53.test(data123)) {
                  const err284 = { instancePath: instancePath + "/config/" + i21 + "/name", schemaPath: "#/properties/config/items/properties/name/pattern", keyword: "pattern", params: { pattern: "^[A-Z][A-Z0-9_]*$" }, message: 'must match pattern "^[A-Z][A-Z0-9_]*$"' };
                  if (vErrors === null) {
                    vErrors = [err284];
                  } else {
                    vErrors.push(err284);
                  }
                  errors++;
                }
              } else {
                const err285 = { instancePath: instancePath + "/config/" + i21 + "/name", schemaPath: "#/properties/config/items/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err285];
                } else {
                  vErrors.push(err285);
                }
                errors++;
              }
            }
            if (data117.kind !== void 0) {
              let data124 = data117.kind;
              if (typeof data124 !== "string") {
                const err286 = { instancePath: instancePath + "/config/" + i21 + "/kind", schemaPath: "#/properties/config/items/properties/kind/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err286];
                } else {
                  vErrors.push(err286);
                }
                errors++;
              }
              if (!(data124 === "secret" || data124 === "setting")) {
                const err287 = { instancePath: instancePath + "/config/" + i21 + "/kind", schemaPath: "#/properties/config/items/properties/kind/enum", keyword: "enum", params: { allowedValues: schema31.properties.config.items.properties.kind.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err287];
                } else {
                  vErrors.push(err287);
                }
                errors++;
              }
              if (typeof data124 !== "string") {
                const err288 = { instancePath: instancePath + "/config/" + i21 + "/kind", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err288];
                } else {
                  vErrors.push(err288);
                }
                errors++;
              }
              const _errs336 = errors;
              const _errs337 = errors;
              if (typeof data124 === "string") {
                if (!pattern4.test(data124)) {
                  const err289 = {};
                  if (vErrors === null) {
                    vErrors = [err289];
                  } else {
                    vErrors.push(err289);
                  }
                  errors++;
                }
              }
              var valid183 = _errs337 === errors;
              if (valid183) {
                const err290 = { instancePath: instancePath + "/config/" + i21 + "/kind", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err290];
                } else {
                  vErrors.push(err290);
                }
                errors++;
              } else {
                errors = _errs336;
                if (vErrors !== null) {
                  if (_errs336) {
                    vErrors.length = _errs336;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
            if (data117.phase !== void 0) {
              let data125 = data117.phase;
              if (typeof data125 !== "string") {
                const err291 = { instancePath: instancePath + "/config/" + i21 + "/phase", schemaPath: "#/properties/config/items/properties/phase/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err291];
                } else {
                  vErrors.push(err291);
                }
                errors++;
              }
              if (!(data125 === "build" || data125 === "runtime")) {
                const err292 = { instancePath: instancePath + "/config/" + i21 + "/phase", schemaPath: "#/properties/config/items/properties/phase/enum", keyword: "enum", params: { allowedValues: schema31.properties.config.items.properties.phase.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err292];
                } else {
                  vErrors.push(err292);
                }
                errors++;
              }
              if (typeof data125 !== "string") {
                const err293 = { instancePath: instancePath + "/config/" + i21 + "/phase", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err293];
                } else {
                  vErrors.push(err293);
                }
                errors++;
              }
              const _errs343 = errors;
              const _errs344 = errors;
              if (typeof data125 === "string") {
                if (!pattern4.test(data125)) {
                  const err294 = {};
                  if (vErrors === null) {
                    vErrors = [err294];
                  } else {
                    vErrors.push(err294);
                  }
                  errors++;
                }
              }
              var valid186 = _errs344 === errors;
              if (valid186) {
                const err295 = { instancePath: instancePath + "/config/" + i21 + "/phase", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err295];
                } else {
                  vErrors.push(err295);
                }
                errors++;
              } else {
                errors = _errs343;
                if (vErrors !== null) {
                  if (_errs343) {
                    vErrors.length = _errs343;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
            if (data117.source !== void 0) {
              let data126 = data117.source;
              if (typeof data126 !== "string") {
                const err296 = { instancePath: instancePath + "/config/" + i21 + "/source", schemaPath: "#/properties/config/items/properties/source/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err296];
                } else {
                  vErrors.push(err296);
                }
                errors++;
              }
              if (!(data126 === "generated" || data126 === "person" || data126 === "host")) {
                const err297 = { instancePath: instancePath + "/config/" + i21 + "/source", schemaPath: "#/properties/config/items/properties/source/enum", keyword: "enum", params: { allowedValues: schema31.properties.config.items.properties.source.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err297];
                } else {
                  vErrors.push(err297);
                }
                errors++;
              }
              if (typeof data126 !== "string") {
                const err298 = { instancePath: instancePath + "/config/" + i21 + "/source", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err298];
                } else {
                  vErrors.push(err298);
                }
                errors++;
              }
              const _errs350 = errors;
              const _errs351 = errors;
              if (typeof data126 === "string") {
                if (!pattern4.test(data126)) {
                  const err299 = {};
                  if (vErrors === null) {
                    vErrors = [err299];
                  } else {
                    vErrors.push(err299);
                  }
                  errors++;
                }
              }
              var valid189 = _errs351 === errors;
              if (valid189) {
                const err300 = { instancePath: instancePath + "/config/" + i21 + "/source", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err300];
                } else {
                  vErrors.push(err300);
                }
                errors++;
              } else {
                errors = _errs350;
                if (vErrors !== null) {
                  if (_errs350) {
                    vErrors.length = _errs350;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
            if (data117.description !== void 0) {
              let data127 = data117.description;
              if (typeof data127 !== "string") {
                const err301 = { instancePath: instancePath + "/config/" + i21 + "/description", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err301];
                } else {
                  vErrors.push(err301);
                }
                errors++;
              }
              const _errs355 = errors;
              const _errs356 = errors;
              if (typeof data127 === "string") {
                if (!pattern4.test(data127)) {
                  const err302 = {};
                  if (vErrors === null) {
                    vErrors = [err302];
                  } else {
                    vErrors.push(err302);
                  }
                  errors++;
                }
              }
              var valid191 = _errs356 === errors;
              if (valid191) {
                const err303 = { instancePath: instancePath + "/config/" + i21 + "/description", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err303];
                } else {
                  vErrors.push(err303);
                }
                errors++;
              } else {
                errors = _errs355;
                if (vErrors !== null) {
                  if (_errs355) {
                    vErrors.length = _errs355;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
          } else {
            const err304 = { instancePath: instancePath + "/config/" + i21, schemaPath: "#/properties/config/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err304];
            } else {
              vErrors.push(err304);
            }
            errors++;
          }
        }
      } else {
        const err305 = { instancePath: instancePath + "/config", schemaPath: "#/properties/config/type", keyword: "type", params: { type: "array" }, message: "must be array" };
        if (vErrors === null) {
          vErrors = [err305];
        } else {
          vErrors.push(err305);
        }
        errors++;
      }
    }
    if (data.postgres !== void 0) {
      let data128 = data.postgres;
      if (data128 && typeof data128 == "object" && !Array.isArray(data128)) {
        if (data128.min_major === void 0) {
          const err306 = { instancePath: instancePath + "/postgres", schemaPath: "#/properties/postgres/required", keyword: "required", params: { missingProperty: "min_major" }, message: "must have required property 'min_major'" };
          if (vErrors === null) {
            vErrors = [err306];
          } else {
            vErrors.push(err306);
          }
          errors++;
        }
        if (data128.extensions === void 0) {
          const err307 = { instancePath: instancePath + "/postgres", schemaPath: "#/properties/postgres/required", keyword: "required", params: { missingProperty: "extensions" }, message: "must have required property 'extensions'" };
          if (vErrors === null) {
            vErrors = [err307];
          } else {
            vErrors.push(err307);
          }
          errors++;
        }
        if (data128.roles === void 0) {
          const err308 = { instancePath: instancePath + "/postgres", schemaPath: "#/properties/postgres/required", keyword: "required", params: { missingProperty: "roles" }, message: "must have required property 'roles'" };
          if (vErrors === null) {
            vErrors = [err308];
          } else {
            vErrors.push(err308);
          }
          errors++;
        }
        for (const key24 in data128) {
          const _errs359 = errors;
          if (typeof key24 !== "string") {
            const err309 = { instancePath: instancePath + "/postgres", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key24 };
            if (vErrors === null) {
              vErrors = [err309];
            } else {
              vErrors.push(err309);
            }
            errors++;
          }
          const _errs362 = errors;
          const _errs363 = errors;
          if (typeof key24 === "string") {
            if (!pattern4.test(key24)) {
              const err310 = {};
              if (vErrors === null) {
                vErrors = [err310];
              } else {
                vErrors.push(err310);
              }
              errors++;
            }
          }
          var valid194 = _errs363 === errors;
          if (valid194) {
            const err311 = { instancePath: instancePath + "/postgres", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key24 };
            if (vErrors === null) {
              vErrors = [err311];
            } else {
              vErrors.push(err311);
            }
            errors++;
          } else {
            errors = _errs362;
            if (vErrors !== null) {
              if (_errs362) {
                vErrors.length = _errs362;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key24 === "string") {
            if (!pattern5.test(key24)) {
              const err312 = { instancePath: instancePath + "/postgres", schemaPath: "#/properties/postgres/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key24 };
              if (vErrors === null) {
                vErrors = [err312];
              } else {
                vErrors.push(err312);
              }
              errors++;
            }
          }
          var valid192 = _errs359 === errors;
          if (!valid192) {
            const err313 = { instancePath: instancePath + "/postgres", schemaPath: "#/properties/postgres/propertyNames", keyword: "propertyNames", params: { propertyName: key24 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err313];
            } else {
              vErrors.push(err313);
            }
            errors++;
          }
        }
        for (const key25 in data128) {
          if (!(key25 === "min_major" || key25 === "extensions" || key25 === "roles" || key25 === "sign_in" || pattern63.test(key25))) {
            if (!validate21(data128[key25], { instancePath: instancePath + "/postgres/" + key25.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data128, parentDataProperty: key25, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data128.min_major !== void 0) {
          let data130 = data128.min_major;
          if (!(typeof data130 == "number" && (!(data130 % 1) && !isNaN(data130)) && isFinite(data130))) {
            const err314 = { instancePath: instancePath + "/postgres/min_major", schemaPath: "#/properties/postgres/properties/min_major/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            if (vErrors === null) {
              vErrors = [err314];
            } else {
              vErrors.push(err314);
            }
            errors++;
          }
          if (typeof data130 == "number" && isFinite(data130)) {
            if (data130 < 1 || isNaN(data130)) {
              const err315 = { instancePath: instancePath + "/postgres/min_major", schemaPath: "#/properties/postgres/properties/min_major/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
              if (vErrors === null) {
                vErrors = [err315];
              } else {
                vErrors.push(err315);
              }
              errors++;
            }
          }
        }
        if (data128.extensions !== void 0) {
          let data131 = data128.extensions;
          if (Array.isArray(data131)) {
            const len21 = data131.length;
            for (let i22 = 0; i22 < len21; i22++) {
              let data132 = data131[i22];
              if (typeof data132 !== "string") {
                const err316 = { instancePath: instancePath + "/postgres/extensions/" + i22, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err316];
                } else {
                  vErrors.push(err316);
                }
                errors++;
              }
              const _errs375 = errors;
              const _errs376 = errors;
              if (typeof data132 === "string") {
                if (!pattern4.test(data132)) {
                  const err317 = {};
                  if (vErrors === null) {
                    vErrors = [err317];
                  } else {
                    vErrors.push(err317);
                  }
                  errors++;
                }
              }
              var valid201 = _errs376 === errors;
              if (valid201) {
                const err318 = { instancePath: instancePath + "/postgres/extensions/" + i22, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err318];
                } else {
                  vErrors.push(err318);
                }
                errors++;
              } else {
                errors = _errs375;
                if (vErrors !== null) {
                  if (_errs375) {
                    vErrors.length = _errs375;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data132 === "string") {
                if (func2(data132) < 1) {
                  const err319 = { instancePath: instancePath + "/postgres/extensions/" + i22, schemaPath: "#/properties/postgres/properties/extensions/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err319];
                  } else {
                    vErrors.push(err319);
                  }
                  errors++;
                }
              } else {
                const err320 = { instancePath: instancePath + "/postgres/extensions/" + i22, schemaPath: "#/properties/postgres/properties/extensions/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err320];
                } else {
                  vErrors.push(err320);
                }
                errors++;
              }
            }
            let i23 = data131.length;
            let j1;
            if (i23 > 1) {
              const indices1 = {};
              for (; i23--; ) {
                let item1 = data131[i23];
                if (typeof item1 !== "string") {
                  continue;
                }
                if (typeof indices1[item1] == "number") {
                  j1 = indices1[item1];
                  const err321 = { instancePath: instancePath + "/postgres/extensions", schemaPath: "#/properties/postgres/properties/extensions/uniqueItems", keyword: "uniqueItems", params: { i: i23, j: j1 }, message: "must NOT have duplicate items (items ## " + j1 + " and " + i23 + " are identical)" };
                  if (vErrors === null) {
                    vErrors = [err321];
                  } else {
                    vErrors.push(err321);
                  }
                  errors++;
                  break;
                }
                indices1[item1] = i23;
              }
            }
          } else {
            const err322 = { instancePath: instancePath + "/postgres/extensions", schemaPath: "#/properties/postgres/properties/extensions/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            if (vErrors === null) {
              vErrors = [err322];
            } else {
              vErrors.push(err322);
            }
            errors++;
          }
        }
        if (data128.roles !== void 0) {
          let data133 = data128.roles;
          if (data133 && typeof data133 == "object" && !Array.isArray(data133)) {
            if (data133.migrate === void 0) {
              const err323 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/properties/postgres/properties/roles/required", keyword: "required", params: { missingProperty: "migrate" }, message: "must have required property 'migrate'" };
              if (vErrors === null) {
                vErrors = [err323];
              } else {
                vErrors.push(err323);
              }
              errors++;
            }
            if (data133.app === void 0) {
              const err324 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/properties/postgres/properties/roles/required", keyword: "required", params: { missingProperty: "app" }, message: "must have required property 'app'" };
              if (vErrors === null) {
                vErrors = [err324];
              } else {
                vErrors.push(err324);
              }
              errors++;
            }
            for (const key26 in data133) {
              const _errs379 = errors;
              if (typeof key26 !== "string") {
                const err325 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key26 };
                if (vErrors === null) {
                  vErrors = [err325];
                } else {
                  vErrors.push(err325);
                }
                errors++;
              }
              const _errs382 = errors;
              const _errs383 = errors;
              if (typeof key26 === "string") {
                if (!pattern4.test(key26)) {
                  const err326 = {};
                  if (vErrors === null) {
                    vErrors = [err326];
                  } else {
                    vErrors.push(err326);
                  }
                  errors++;
                }
              }
              var valid205 = _errs383 === errors;
              if (valid205) {
                const err327 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key26 };
                if (vErrors === null) {
                  vErrors = [err327];
                } else {
                  vErrors.push(err327);
                }
                errors++;
              } else {
                errors = _errs382;
                if (vErrors !== null) {
                  if (_errs382) {
                    vErrors.length = _errs382;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key26 === "string") {
                if (!pattern5.test(key26)) {
                  const err328 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/properties/postgres/properties/roles/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key26 };
                  if (vErrors === null) {
                    vErrors = [err328];
                  } else {
                    vErrors.push(err328);
                  }
                  errors++;
                }
              }
              var valid203 = _errs379 === errors;
              if (!valid203) {
                const err329 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/properties/postgres/properties/roles/propertyNames", keyword: "propertyNames", params: { propertyName: key26 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err329];
                } else {
                  vErrors.push(err329);
                }
                errors++;
              }
            }
            for (const key27 in data133) {
              if (!(key27 === "migrate" || key27 === "app" || key27 === "auth" || pattern67.test(key27))) {
                if (!validate21(data133[key27], { instancePath: instancePath + "/postgres/roles/" + key27.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data133, parentDataProperty: key27, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data133.migrate !== void 0) {
              if ("owner" !== data133.migrate) {
                const err330 = { instancePath: instancePath + "/postgres/roles/migrate", schemaPath: "#/properties/postgres/properties/roles/properties/migrate/const", keyword: "const", params: { allowedValue: "owner" }, message: "must be equal to constant" };
                if (vErrors === null) {
                  vErrors = [err330];
                } else {
                  vErrors.push(err330);
                }
                errors++;
              }
            }
            if (data133.app !== void 0) {
              if ("no-owner-no-bypassrls" !== data133.app) {
                const err331 = { instancePath: instancePath + "/postgres/roles/app", schemaPath: "#/properties/postgres/properties/roles/properties/app/const", keyword: "const", params: { allowedValue: "no-owner-no-bypassrls" }, message: "must be equal to constant" };
                if (vErrors === null) {
                  vErrors = [err331];
                } else {
                  vErrors.push(err331);
                }
                errors++;
              }
            }
            if (data133.auth !== void 0) {
              if ("no-owner-no-bypassrls" !== data133.auth) {
                const err332 = { instancePath: instancePath + "/postgres/roles/auth", schemaPath: "#/properties/postgres/properties/roles/properties/auth/const", keyword: "const", params: { allowedValue: "no-owner-no-bypassrls" }, message: "must be equal to constant" };
                if (vErrors === null) {
                  vErrors = [err332];
                } else {
                  vErrors.push(err332);
                }
                errors++;
              }
            }
            for (const key28 in data133) {
              if (pattern67.test(key28)) {
                const err333 = { instancePath: instancePath + "/postgres/roles/" + key28.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/postgres/properties/roles/patternProperties/%5E(%3F!(%3F%3Amigrate%7Capp%7Cauth)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err333];
                } else {
                  vErrors.push(err333);
                }
                errors++;
              }
            }
          } else {
            const err334 = { instancePath: instancePath + "/postgres/roles", schemaPath: "#/properties/postgres/properties/roles/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err334];
            } else {
              vErrors.push(err334);
            }
            errors++;
          }
        }
        if (data128.sign_in !== void 0) {
          let data139 = data128.sign_in;
          if (data139 && typeof data139 == "object" && !Array.isArray(data139)) {
            if (data139.schema === void 0) {
              const err335 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/required", keyword: "required", params: { missingProperty: "schema" }, message: "must have required property 'schema'" };
              if (vErrors === null) {
                vErrors = [err335];
              } else {
                vErrors.push(err335);
              }
              errors++;
            }
            if (data139.tables === void 0) {
              const err336 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/required", keyword: "required", params: { missingProperty: "tables" }, message: "must have required property 'tables'" };
              if (vErrors === null) {
                vErrors = [err336];
              } else {
                vErrors.push(err336);
              }
              errors++;
            }
            if (data139.owner === void 0) {
              const err337 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/required", keyword: "required", params: { missingProperty: "owner" }, message: "must have required property 'owner'" };
              if (vErrors === null) {
                vErrors = [err337];
              } else {
                vErrors.push(err337);
              }
              errors++;
            }
            if (data139.migration === void 0) {
              const err338 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/required", keyword: "required", params: { missingProperty: "migration" }, message: "must have required property 'migration'" };
              if (vErrors === null) {
                vErrors = [err338];
              } else {
                vErrors.push(err338);
              }
              errors++;
            }
            if (data139.runtime_role === void 0) {
              const err339 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/required", keyword: "required", params: { missingProperty: "runtime_role" }, message: "must have required property 'runtime_role'" };
              if (vErrors === null) {
                vErrors = [err339];
              } else {
                vErrors.push(err339);
              }
              errors++;
            }
            if (data139.permissions === void 0) {
              const err340 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/required", keyword: "required", params: { missingProperty: "permissions" }, message: "must have required property 'permissions'" };
              if (vErrors === null) {
                vErrors = [err340];
              } else {
                vErrors.push(err340);
              }
              errors++;
            }
            for (const key29 in data139) {
              const _errs391 = errors;
              if (typeof key29 !== "string") {
                const err341 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key29 };
                if (vErrors === null) {
                  vErrors = [err341];
                } else {
                  vErrors.push(err341);
                }
                errors++;
              }
              const _errs394 = errors;
              const _errs395 = errors;
              if (typeof key29 === "string") {
                if (!pattern4.test(key29)) {
                  const err342 = {};
                  if (vErrors === null) {
                    vErrors = [err342];
                  } else {
                    vErrors.push(err342);
                  }
                  errors++;
                }
              }
              var valid211 = _errs395 === errors;
              if (valid211) {
                const err343 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key29 };
                if (vErrors === null) {
                  vErrors = [err343];
                } else {
                  vErrors.push(err343);
                }
                errors++;
              } else {
                errors = _errs394;
                if (vErrors !== null) {
                  if (_errs394) {
                    vErrors.length = _errs394;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key29 === "string") {
                if (!pattern5.test(key29)) {
                  const err344 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key29 };
                  if (vErrors === null) {
                    vErrors = [err344];
                  } else {
                    vErrors.push(err344);
                  }
                  errors++;
                }
              }
              var valid209 = _errs391 === errors;
              if (!valid209) {
                const err345 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/propertyNames", keyword: "propertyNames", params: { propertyName: key29 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err345];
                } else {
                  vErrors.push(err345);
                }
                errors++;
              }
            }
            for (const key30 in data139) {
              if (!(key30 === "schema" || key30 === "tables" || key30 === "owner" || key30 === "migration" || key30 === "runtime_role" || key30 === "permissions" || pattern71.test(key30))) {
                if (!validate21(data139[key30], { instancePath: instancePath + "/postgres/sign_in/" + key30.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data139, parentDataProperty: key30, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data139.schema !== void 0) {
              let data141 = data139.schema;
              if (typeof data141 !== "string") {
                const err346 = { instancePath: instancePath + "/postgres/sign_in/schema", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err346];
                } else {
                  vErrors.push(err346);
                }
                errors++;
              }
              const _errs403 = errors;
              const _errs404 = errors;
              if (typeof data141 === "string") {
                if (!pattern4.test(data141)) {
                  const err347 = {};
                  if (vErrors === null) {
                    vErrors = [err347];
                  } else {
                    vErrors.push(err347);
                  }
                  errors++;
                }
              }
              var valid216 = _errs404 === errors;
              if (valid216) {
                const err348 = { instancePath: instancePath + "/postgres/sign_in/schema", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err348];
                } else {
                  vErrors.push(err348);
                }
                errors++;
              } else {
                errors = _errs403;
                if (vErrors !== null) {
                  if (_errs403) {
                    vErrors.length = _errs403;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data141 === "string") {
                if (func2(data141) < 1) {
                  const err349 = { instancePath: instancePath + "/postgres/sign_in/schema", schemaPath: "#/properties/postgres/properties/sign_in/properties/schema/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err349];
                  } else {
                    vErrors.push(err349);
                  }
                  errors++;
                }
              } else {
                const err350 = { instancePath: instancePath + "/postgres/sign_in/schema", schemaPath: "#/properties/postgres/properties/sign_in/properties/schema/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err350];
                } else {
                  vErrors.push(err350);
                }
                errors++;
              }
            }
            if (data139.tables !== void 0) {
              let data142 = data139.tables;
              if (Array.isArray(data142)) {
                if (data142.length < 1) {
                  const err351 = { instancePath: instancePath + "/postgres/sign_in/tables", schemaPath: "#/properties/postgres/properties/sign_in/properties/tables/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
                  if (vErrors === null) {
                    vErrors = [err351];
                  } else {
                    vErrors.push(err351);
                  }
                  errors++;
                }
                const len22 = data142.length;
                for (let i24 = 0; i24 < len22; i24++) {
                  let data143 = data142[i24];
                  if (typeof data143 !== "string") {
                    const err352 = { instancePath: instancePath + "/postgres/sign_in/tables/" + i24, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err352];
                    } else {
                      vErrors.push(err352);
                    }
                    errors++;
                  }
                  const _errs412 = errors;
                  const _errs413 = errors;
                  if (typeof data143 === "string") {
                    if (!pattern4.test(data143)) {
                      const err353 = {};
                      if (vErrors === null) {
                        vErrors = [err353];
                      } else {
                        vErrors.push(err353);
                      }
                      errors++;
                    }
                  }
                  var valid221 = _errs413 === errors;
                  if (valid221) {
                    const err354 = { instancePath: instancePath + "/postgres/sign_in/tables/" + i24, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err354];
                    } else {
                      vErrors.push(err354);
                    }
                    errors++;
                  } else {
                    errors = _errs412;
                    if (vErrors !== null) {
                      if (_errs412) {
                        vErrors.length = _errs412;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data143 === "string") {
                    if (func2(data143) < 1) {
                      const err355 = { instancePath: instancePath + "/postgres/sign_in/tables/" + i24, schemaPath: "#/properties/postgres/properties/sign_in/properties/tables/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                      if (vErrors === null) {
                        vErrors = [err355];
                      } else {
                        vErrors.push(err355);
                      }
                      errors++;
                    }
                  } else {
                    const err356 = { instancePath: instancePath + "/postgres/sign_in/tables/" + i24, schemaPath: "#/properties/postgres/properties/sign_in/properties/tables/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err356];
                    } else {
                      vErrors.push(err356);
                    }
                    errors++;
                  }
                }
                let i25 = data142.length;
                let j2;
                if (i25 > 1) {
                  const indices2 = {};
                  for (; i25--; ) {
                    let item2 = data142[i25];
                    if (typeof item2 !== "string") {
                      continue;
                    }
                    if (typeof indices2[item2] == "number") {
                      j2 = indices2[item2];
                      const err357 = { instancePath: instancePath + "/postgres/sign_in/tables", schemaPath: "#/properties/postgres/properties/sign_in/properties/tables/uniqueItems", keyword: "uniqueItems", params: { i: i25, j: j2 }, message: "must NOT have duplicate items (items ## " + j2 + " and " + i25 + " are identical)" };
                      if (vErrors === null) {
                        vErrors = [err357];
                      } else {
                        vErrors.push(err357);
                      }
                      errors++;
                      break;
                    }
                    indices2[item2] = i25;
                  }
                }
              } else {
                const err358 = { instancePath: instancePath + "/postgres/sign_in/tables", schemaPath: "#/properties/postgres/properties/sign_in/properties/tables/type", keyword: "type", params: { type: "array" }, message: "must be array" };
                if (vErrors === null) {
                  vErrors = [err358];
                } else {
                  vErrors.push(err358);
                }
                errors++;
              }
            }
            if (data139.owner !== void 0) {
              let data144 = data139.owner;
              if (typeof data144 !== "string") {
                const err359 = { instancePath: instancePath + "/postgres/sign_in/owner", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err359];
                } else {
                  vErrors.push(err359);
                }
                errors++;
              }
              const _errs419 = errors;
              const _errs420 = errors;
              if (typeof data144 === "string") {
                if (!pattern4.test(data144)) {
                  const err360 = {};
                  if (vErrors === null) {
                    vErrors = [err360];
                  } else {
                    vErrors.push(err360);
                  }
                  errors++;
                }
              }
              var valid225 = _errs420 === errors;
              if (valid225) {
                const err361 = { instancePath: instancePath + "/postgres/sign_in/owner", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err361];
                } else {
                  vErrors.push(err361);
                }
                errors++;
              } else {
                errors = _errs419;
                if (vErrors !== null) {
                  if (_errs419) {
                    vErrors.length = _errs419;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data144 === "string") {
                if (func2(data144) < 1) {
                  const err362 = { instancePath: instancePath + "/postgres/sign_in/owner", schemaPath: "#/properties/postgres/properties/sign_in/properties/owner/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err362];
                  } else {
                    vErrors.push(err362);
                  }
                  errors++;
                }
              } else {
                const err363 = { instancePath: instancePath + "/postgres/sign_in/owner", schemaPath: "#/properties/postgres/properties/sign_in/properties/owner/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err363];
                } else {
                  vErrors.push(err363);
                }
                errors++;
              }
            }
            if (data139.migration !== void 0) {
              if (!validate25(data139.migration, { instancePath: instancePath + "/postgres/sign_in/migration", parentData: data139, parentDataProperty: "migration", rootData, dynamicAnchors })) {
                vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
                errors = vErrors.length;
              }
            }
            if (data139.runtime_role !== void 0) {
              let data146 = data139.runtime_role;
              if (typeof data146 !== "string") {
                const err364 = { instancePath: instancePath + "/postgres/sign_in/runtime_role", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err364];
                } else {
                  vErrors.push(err364);
                }
                errors++;
              }
              const _errs427 = errors;
              const _errs428 = errors;
              if (typeof data146 === "string") {
                if (!pattern4.test(data146)) {
                  const err365 = {};
                  if (vErrors === null) {
                    vErrors = [err365];
                  } else {
                    vErrors.push(err365);
                  }
                  errors++;
                }
              }
              var valid228 = _errs428 === errors;
              if (valid228) {
                const err366 = { instancePath: instancePath + "/postgres/sign_in/runtime_role", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err366];
                } else {
                  vErrors.push(err366);
                }
                errors++;
              } else {
                errors = _errs427;
                if (vErrors !== null) {
                  if (_errs427) {
                    vErrors.length = _errs427;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data146 === "string") {
                if (func2(data146) < 1) {
                  const err367 = { instancePath: instancePath + "/postgres/sign_in/runtime_role", schemaPath: "#/properties/postgres/properties/sign_in/properties/runtime_role/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err367];
                  } else {
                    vErrors.push(err367);
                  }
                  errors++;
                }
              } else {
                const err368 = { instancePath: instancePath + "/postgres/sign_in/runtime_role", schemaPath: "#/properties/postgres/properties/sign_in/properties/runtime_role/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err368];
                } else {
                  vErrors.push(err368);
                }
                errors++;
              }
            }
            if (data139.permissions !== void 0) {
              let data147 = data139.permissions;
              if (typeof data147 !== "string") {
                const err369 = { instancePath: instancePath + "/postgres/sign_in/permissions", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err369];
                } else {
                  vErrors.push(err369);
                }
                errors++;
              }
              const _errs434 = errors;
              const _errs435 = errors;
              if (typeof data147 === "string") {
                if (!pattern4.test(data147)) {
                  const err370 = {};
                  if (vErrors === null) {
                    vErrors = [err370];
                  } else {
                    vErrors.push(err370);
                  }
                  errors++;
                }
              }
              var valid231 = _errs435 === errors;
              if (valid231) {
                const err371 = { instancePath: instancePath + "/postgres/sign_in/permissions", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err371];
                } else {
                  vErrors.push(err371);
                }
                errors++;
              } else {
                errors = _errs434;
                if (vErrors !== null) {
                  if (_errs434) {
                    vErrors.length = _errs434;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data147 === "string") {
                if (func2(data147) < 1) {
                  const err372 = { instancePath: instancePath + "/postgres/sign_in/permissions", schemaPath: "#/properties/postgres/properties/sign_in/properties/permissions/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err372];
                  } else {
                    vErrors.push(err372);
                  }
                  errors++;
                }
              } else {
                const err373 = { instancePath: instancePath + "/postgres/sign_in/permissions", schemaPath: "#/properties/postgres/properties/sign_in/properties/permissions/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err373];
                } else {
                  vErrors.push(err373);
                }
                errors++;
              }
            }
            for (const key31 in data139) {
              if (pattern71.test(key31)) {
                const err374 = { instancePath: instancePath + "/postgres/sign_in/" + key31.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/postgres/properties/sign_in/patternProperties/%5E(%3F!(%3F%3Aschema%7Ctables%7Cowner%7Cmigration%7Cruntime_role%7Cpermissions)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err374];
                } else {
                  vErrors.push(err374);
                }
                errors++;
              }
            }
          } else {
            const err375 = { instancePath: instancePath + "/postgres/sign_in", schemaPath: "#/properties/postgres/properties/sign_in/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err375];
            } else {
              vErrors.push(err375);
            }
            errors++;
          }
        }
        for (const key32 in data128) {
          if (pattern63.test(key32)) {
            const err376 = { instancePath: instancePath + "/postgres/" + key32.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/postgres/patternProperties/%5E(%3F!(%3F%3Amin_major%7Cextensions%7Croles%7Csign_in)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err376];
            } else {
              vErrors.push(err376);
            }
            errors++;
          }
        }
      } else {
        const err377 = { instancePath: instancePath + "/postgres", schemaPath: "#/properties/postgres/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err377];
        } else {
          vErrors.push(err377);
        }
        errors++;
      }
    }
    if (data.files !== void 0) {
      let data150 = data.files;
      if (data150 && typeof data150 == "object" && !Array.isArray(data150)) {
        if (data150.port === void 0) {
          const err378 = { instancePath: instancePath + "/files", schemaPath: "#/properties/files/required", keyword: "required", params: { missingProperty: "port" }, message: "must have required property 'port'" };
          if (vErrors === null) {
            vErrors = [err378];
          } else {
            vErrors.push(err378);
          }
          errors++;
        }
        if (data150.buckets === void 0) {
          const err379 = { instancePath: instancePath + "/files", schemaPath: "#/properties/files/required", keyword: "required", params: { missingProperty: "buckets" }, message: "must have required property 'buckets'" };
          if (vErrors === null) {
            vErrors = [err379];
          } else {
            vErrors.push(err379);
          }
          errors++;
        }
        for (const key33 in data150) {
          const _errs438 = errors;
          if (typeof key33 !== "string") {
            const err380 = { instancePath: instancePath + "/files", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key33 };
            if (vErrors === null) {
              vErrors = [err380];
            } else {
              vErrors.push(err380);
            }
            errors++;
          }
          const _errs441 = errors;
          const _errs442 = errors;
          if (typeof key33 === "string") {
            if (!pattern4.test(key33)) {
              const err381 = {};
              if (vErrors === null) {
                vErrors = [err381];
              } else {
                vErrors.push(err381);
              }
              errors++;
            }
          }
          var valid236 = _errs442 === errors;
          if (valid236) {
            const err382 = { instancePath: instancePath + "/files", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key33 };
            if (vErrors === null) {
              vErrors = [err382];
            } else {
              vErrors.push(err382);
            }
            errors++;
          } else {
            errors = _errs441;
            if (vErrors !== null) {
              if (_errs441) {
                vErrors.length = _errs441;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key33 === "string") {
            if (!pattern5.test(key33)) {
              const err383 = { instancePath: instancePath + "/files", schemaPath: "#/properties/files/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key33 };
              if (vErrors === null) {
                vErrors = [err383];
              } else {
                vErrors.push(err383);
              }
              errors++;
            }
          }
          var valid234 = _errs438 === errors;
          if (!valid234) {
            const err384 = { instancePath: instancePath + "/files", schemaPath: "#/properties/files/propertyNames", keyword: "propertyNames", params: { propertyName: key33 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err384];
            } else {
              vErrors.push(err384);
            }
            errors++;
          }
        }
        for (const key34 in data150) {
          if (!(key34 === "port" || key34 === "buckets" || pattern81.test(key34))) {
            if (!validate21(data150[key34], { instancePath: instancePath + "/files/" + key34.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data150, parentDataProperty: key34, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data150.port !== void 0) {
          let data152 = data150.port;
          if (typeof data152 !== "string") {
            const err385 = { instancePath: instancePath + "/files/port", schemaPath: "#/properties/files/properties/port/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err385];
            } else {
              vErrors.push(err385);
            }
            errors++;
          }
          if (!(data152 === "s3" || data152 === "azure-blob")) {
            const err386 = { instancePath: instancePath + "/files/port", schemaPath: "#/properties/files/properties/port/enum", keyword: "enum", params: { allowedValues: schema31.properties.files.properties.port.enum }, message: "must be equal to one of the allowed values" };
            if (vErrors === null) {
              vErrors = [err386];
            } else {
              vErrors.push(err386);
            }
            errors++;
          }
          if (typeof data152 !== "string") {
            const err387 = { instancePath: instancePath + "/files/port", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err387];
            } else {
              vErrors.push(err387);
            }
            errors++;
          }
          const _errs450 = errors;
          const _errs451 = errors;
          if (typeof data152 === "string") {
            if (!pattern4.test(data152)) {
              const err388 = {};
              if (vErrors === null) {
                vErrors = [err388];
              } else {
                vErrors.push(err388);
              }
              errors++;
            }
          }
          var valid241 = _errs451 === errors;
          if (valid241) {
            const err389 = { instancePath: instancePath + "/files/port", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err389];
            } else {
              vErrors.push(err389);
            }
            errors++;
          } else {
            errors = _errs450;
            if (vErrors !== null) {
              if (_errs450) {
                vErrors.length = _errs450;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (data150.buckets !== void 0) {
          let data153 = data150.buckets;
          if (Array.isArray(data153)) {
            if (data153.length < 1) {
              const err390 = { instancePath: instancePath + "/files/buckets", schemaPath: "#/properties/files/properties/buckets/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
              if (vErrors === null) {
                vErrors = [err390];
              } else {
                vErrors.push(err390);
              }
              errors++;
            }
            const len23 = data153.length;
            for (let i26 = 0; i26 < len23; i26++) {
              let data154 = data153[i26];
              if (data154 && typeof data154 == "object" && !Array.isArray(data154)) {
                if (data154.name === void 0) {
                  const err391 = { instancePath: instancePath + "/files/buckets/" + i26, schemaPath: "#/properties/files/properties/buckets/items/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                  if (vErrors === null) {
                    vErrors = [err391];
                  } else {
                    vErrors.push(err391);
                  }
                  errors++;
                }
                if (data154.private === void 0) {
                  const err392 = { instancePath: instancePath + "/files/buckets/" + i26, schemaPath: "#/properties/files/properties/buckets/items/required", keyword: "required", params: { missingProperty: "private" }, message: "must have required property 'private'" };
                  if (vErrors === null) {
                    vErrors = [err392];
                  } else {
                    vErrors.push(err392);
                  }
                  errors++;
                }
                if (data154.link_minutes === void 0) {
                  const err393 = { instancePath: instancePath + "/files/buckets/" + i26, schemaPath: "#/properties/files/properties/buckets/items/required", keyword: "required", params: { missingProperty: "link_minutes" }, message: "must have required property 'link_minutes'" };
                  if (vErrors === null) {
                    vErrors = [err393];
                  } else {
                    vErrors.push(err393);
                  }
                  errors++;
                }
                for (const key35 in data154) {
                  const _errs456 = errors;
                  if (typeof key35 !== "string") {
                    const err394 = { instancePath: instancePath + "/files/buckets/" + i26, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key35 };
                    if (vErrors === null) {
                      vErrors = [err394];
                    } else {
                      vErrors.push(err394);
                    }
                    errors++;
                  }
                  const _errs459 = errors;
                  const _errs460 = errors;
                  if (typeof key35 === "string") {
                    if (!pattern4.test(key35)) {
                      const err395 = {};
                      if (vErrors === null) {
                        vErrors = [err395];
                      } else {
                        vErrors.push(err395);
                      }
                      errors++;
                    }
                  }
                  var valid246 = _errs460 === errors;
                  if (valid246) {
                    const err396 = { instancePath: instancePath + "/files/buckets/" + i26, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key35 };
                    if (vErrors === null) {
                      vErrors = [err396];
                    } else {
                      vErrors.push(err396);
                    }
                    errors++;
                  } else {
                    errors = _errs459;
                    if (vErrors !== null) {
                      if (_errs459) {
                        vErrors.length = _errs459;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof key35 === "string") {
                    if (!pattern5.test(key35)) {
                      const err397 = { instancePath: instancePath + "/files/buckets/" + i26, schemaPath: "#/properties/files/properties/buckets/items/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key35 };
                      if (vErrors === null) {
                        vErrors = [err397];
                      } else {
                        vErrors.push(err397);
                      }
                      errors++;
                    }
                  }
                  var valid244 = _errs456 === errors;
                  if (!valid244) {
                    const err398 = { instancePath: instancePath + "/files/buckets/" + i26, schemaPath: "#/properties/files/properties/buckets/items/propertyNames", keyword: "propertyNames", params: { propertyName: key35 }, message: "property name must be valid" };
                    if (vErrors === null) {
                      vErrors = [err398];
                    } else {
                      vErrors.push(err398);
                    }
                    errors++;
                  }
                }
                for (const key36 in data154) {
                  if (!(key36 === "name" || key36 === "private" || key36 === "link_minutes" || pattern85.test(key36))) {
                    if (!validate21(data154[key36], { instancePath: instancePath + "/files/buckets/" + i26 + "/" + key36.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data154, parentDataProperty: key36, rootData, dynamicAnchors })) {
                      vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                      errors = vErrors.length;
                    }
                  }
                }
                if (data154.name !== void 0) {
                  let data156 = data154.name;
                  if (typeof data156 !== "string") {
                    const err399 = { instancePath: instancePath + "/files/buckets/" + i26 + "/name", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err399];
                    } else {
                      vErrors.push(err399);
                    }
                    errors++;
                  }
                  const _errs468 = errors;
                  const _errs469 = errors;
                  if (typeof data156 === "string") {
                    if (!pattern4.test(data156)) {
                      const err400 = {};
                      if (vErrors === null) {
                        vErrors = [err400];
                      } else {
                        vErrors.push(err400);
                      }
                      errors++;
                    }
                  }
                  var valid251 = _errs469 === errors;
                  if (valid251) {
                    const err401 = { instancePath: instancePath + "/files/buckets/" + i26 + "/name", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err401];
                    } else {
                      vErrors.push(err401);
                    }
                    errors++;
                  } else {
                    errors = _errs468;
                    if (vErrors !== null) {
                      if (_errs468) {
                        vErrors.length = _errs468;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data156 === "string") {
                    if (func2(data156) < 1) {
                      const err402 = { instancePath: instancePath + "/files/buckets/" + i26 + "/name", schemaPath: "#/properties/files/properties/buckets/items/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                      if (vErrors === null) {
                        vErrors = [err402];
                      } else {
                        vErrors.push(err402);
                      }
                      errors++;
                    }
                    if (!pattern17.test(data156)) {
                      const err403 = { instancePath: instancePath + "/files/buckets/" + i26 + "/name", schemaPath: "#/properties/files/properties/buckets/items/properties/name/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$" }, message: 'must match pattern "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$"' };
                      if (vErrors === null) {
                        vErrors = [err403];
                      } else {
                        vErrors.push(err403);
                      }
                      errors++;
                    }
                  } else {
                    const err404 = { instancePath: instancePath + "/files/buckets/" + i26 + "/name", schemaPath: "#/properties/files/properties/buckets/items/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err404];
                    } else {
                      vErrors.push(err404);
                    }
                    errors++;
                  }
                }
                if (data154.private !== void 0) {
                  if (typeof data154.private !== "boolean") {
                    const err405 = { instancePath: instancePath + "/files/buckets/" + i26 + "/private", schemaPath: "#/properties/files/properties/buckets/items/properties/private/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                    if (vErrors === null) {
                      vErrors = [err405];
                    } else {
                      vErrors.push(err405);
                    }
                    errors++;
                  }
                }
                if (data154.link_minutes !== void 0) {
                  let data158 = data154.link_minutes;
                  if (!(typeof data158 == "number" && (!(data158 % 1) && !isNaN(data158)) && isFinite(data158))) {
                    const err406 = { instancePath: instancePath + "/files/buckets/" + i26 + "/link_minutes", schemaPath: "#/properties/files/properties/buckets/items/properties/link_minutes/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    if (vErrors === null) {
                      vErrors = [err406];
                    } else {
                      vErrors.push(err406);
                    }
                    errors++;
                  }
                  if (typeof data158 == "number" && isFinite(data158)) {
                    if (data158 < 1 || isNaN(data158)) {
                      const err407 = { instancePath: instancePath + "/files/buckets/" + i26 + "/link_minutes", schemaPath: "#/properties/files/properties/buckets/items/properties/link_minutes/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                      if (vErrors === null) {
                        vErrors = [err407];
                      } else {
                        vErrors.push(err407);
                      }
                      errors++;
                    }
                  }
                }
                for (const key37 in data154) {
                  if (pattern85.test(key37)) {
                    const err408 = { instancePath: instancePath + "/files/buckets/" + i26 + "/" + key37.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/files/properties/buckets/items/patternProperties/%5E(%3F!(%3F%3Aname%7Cprivate%7Clink_minutes)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                    if (vErrors === null) {
                      vErrors = [err408];
                    } else {
                      vErrors.push(err408);
                    }
                    errors++;
                  }
                }
              } else {
                const err409 = { instancePath: instancePath + "/files/buckets/" + i26, schemaPath: "#/properties/files/properties/buckets/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                if (vErrors === null) {
                  vErrors = [err409];
                } else {
                  vErrors.push(err409);
                }
                errors++;
              }
            }
          } else {
            const err410 = { instancePath: instancePath + "/files/buckets", schemaPath: "#/properties/files/properties/buckets/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            if (vErrors === null) {
              vErrors = [err410];
            } else {
              vErrors.push(err410);
            }
            errors++;
          }
        }
        for (const key38 in data150) {
          if (pattern81.test(key38)) {
            const err411 = { instancePath: instancePath + "/files/" + key38.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/files/patternProperties/%5E(%3F!(%3F%3Aport%7Cbuckets)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err411];
            } else {
              vErrors.push(err411);
            }
            errors++;
          }
        }
      } else {
        const err412 = { instancePath: instancePath + "/files", schemaPath: "#/properties/files/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err412];
        } else {
          vErrors.push(err412);
        }
        errors++;
      }
    }
    if (data.email !== void 0) {
      let data161 = data.email;
      if (data161 && typeof data161 == "object" && !Array.isArray(data161)) {
        if (data161.transport === void 0) {
          const err413 = { instancePath: instancePath + "/email", schemaPath: "#/properties/email/required", keyword: "required", params: { missingProperty: "transport" }, message: "must have required property 'transport'" };
          if (vErrors === null) {
            vErrors = [err413];
          } else {
            vErrors.push(err413);
          }
          errors++;
        }
        if (data161.sender_domain === void 0) {
          const err414 = { instancePath: instancePath + "/email", schemaPath: "#/properties/email/required", keyword: "required", params: { missingProperty: "sender_domain" }, message: "must have required property 'sender_domain'" };
          if (vErrors === null) {
            vErrors = [err414];
          } else {
            vErrors.push(err414);
          }
          errors++;
        }
        if (data161.inbound === void 0) {
          const err415 = { instancePath: instancePath + "/email", schemaPath: "#/properties/email/required", keyword: "required", params: { missingProperty: "inbound" }, message: "must have required property 'inbound'" };
          if (vErrors === null) {
            vErrors = [err415];
          } else {
            vErrors.push(err415);
          }
          errors++;
        }
        for (const key39 in data161) {
          const _errs476 = errors;
          if (typeof key39 !== "string") {
            const err416 = { instancePath: instancePath + "/email", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key39 };
            if (vErrors === null) {
              vErrors = [err416];
            } else {
              vErrors.push(err416);
            }
            errors++;
          }
          const _errs479 = errors;
          const _errs480 = errors;
          if (typeof key39 === "string") {
            if (!pattern4.test(key39)) {
              const err417 = {};
              if (vErrors === null) {
                vErrors = [err417];
              } else {
                vErrors.push(err417);
              }
              errors++;
            }
          }
          var valid256 = _errs480 === errors;
          if (valid256) {
            const err418 = { instancePath: instancePath + "/email", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key39 };
            if (vErrors === null) {
              vErrors = [err418];
            } else {
              vErrors.push(err418);
            }
            errors++;
          } else {
            errors = _errs479;
            if (vErrors !== null) {
              if (_errs479) {
                vErrors.length = _errs479;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key39 === "string") {
            if (!pattern5.test(key39)) {
              const err419 = { instancePath: instancePath + "/email", schemaPath: "#/properties/email/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key39 };
              if (vErrors === null) {
                vErrors = [err419];
              } else {
                vErrors.push(err419);
              }
              errors++;
            }
          }
          var valid254 = _errs476 === errors;
          if (!valid254) {
            const err420 = { instancePath: instancePath + "/email", schemaPath: "#/properties/email/propertyNames", keyword: "propertyNames", params: { propertyName: key39 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err420];
            } else {
              vErrors.push(err420);
            }
            errors++;
          }
        }
        for (const key40 in data161) {
          if (!(key40 === "transport" || key40 === "sender_domain" || key40 === "inbound" || pattern92.test(key40))) {
            if (!validate21(data161[key40], { instancePath: instancePath + "/email/" + key40.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data161, parentDataProperty: key40, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data161.transport !== void 0) {
          if ("smtp" !== data161.transport) {
            const err421 = { instancePath: instancePath + "/email/transport", schemaPath: "#/properties/email/properties/transport/const", keyword: "const", params: { allowedValue: "smtp" }, message: "must be equal to constant" };
            if (vErrors === null) {
              vErrors = [err421];
            } else {
              vErrors.push(err421);
            }
            errors++;
          }
        }
        if (data161.sender_domain !== void 0) {
          let data164 = data161.sender_domain;
          if (typeof data164 !== "string") {
            const err422 = { instancePath: instancePath + "/email/sender_domain", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err422];
            } else {
              vErrors.push(err422);
            }
            errors++;
          }
          const _errs489 = errors;
          const _errs490 = errors;
          if (typeof data164 === "string") {
            if (!pattern4.test(data164)) {
              const err423 = {};
              if (vErrors === null) {
                vErrors = [err423];
              } else {
                vErrors.push(err423);
              }
              errors++;
            }
          }
          var valid261 = _errs490 === errors;
          if (valid261) {
            const err424 = { instancePath: instancePath + "/email/sender_domain", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err424];
            } else {
              vErrors.push(err424);
            }
            errors++;
          } else {
            errors = _errs489;
            if (vErrors !== null) {
              if (_errs489) {
                vErrors.length = _errs489;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data164 === "string") {
            if (func2(data164) < 1) {
              const err425 = { instancePath: instancePath + "/email/sender_domain", schemaPath: "#/properties/email/properties/sender_domain/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err425];
              } else {
                vErrors.push(err425);
              }
              errors++;
            }
            if (!pattern94.test(data164)) {
              const err426 = { instancePath: instancePath + "/email/sender_domain", schemaPath: "#/properties/email/properties/sender_domain/pattern", keyword: "pattern", params: { pattern: "^(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}$" }, message: 'must match pattern "^(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,}$"' };
              if (vErrors === null) {
                vErrors = [err426];
              } else {
                vErrors.push(err426);
              }
              errors++;
            }
          } else {
            const err427 = { instancePath: instancePath + "/email/sender_domain", schemaPath: "#/properties/email/properties/sender_domain/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err427];
            } else {
              vErrors.push(err427);
            }
            errors++;
          }
        }
        if (data161.inbound !== void 0) {
          if (typeof data161.inbound !== "boolean") {
            const err428 = { instancePath: instancePath + "/email/inbound", schemaPath: "#/properties/email/properties/inbound/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
            if (vErrors === null) {
              vErrors = [err428];
            } else {
              vErrors.push(err428);
            }
            errors++;
          }
        }
        for (const key41 in data161) {
          if (pattern92.test(key41)) {
            const err429 = { instancePath: instancePath + "/email/" + key41.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/email/patternProperties/%5E(%3F!(%3F%3Atransport%7Csender_domain%7Cinbound)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err429];
            } else {
              vErrors.push(err429);
            }
            errors++;
          }
        }
      } else {
        const err430 = { instancePath: instancePath + "/email", schemaPath: "#/properties/email/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err430];
        } else {
          vErrors.push(err430);
        }
        errors++;
      }
    }
    if (data.jobs !== void 0) {
      let data167 = data.jobs;
      if (data167 && typeof data167 == "object" && !Array.isArray(data167)) {
        if (data167.library === void 0) {
          const err431 = { instancePath: instancePath + "/jobs", schemaPath: "#/properties/jobs/required", keyword: "required", params: { missingProperty: "library" }, message: "must have required property 'library'" };
          if (vErrors === null) {
            vErrors = [err431];
          } else {
            vErrors.push(err431);
          }
          errors++;
        }
        if (data167.runner === void 0) {
          const err432 = { instancePath: instancePath + "/jobs", schemaPath: "#/properties/jobs/required", keyword: "required", params: { missingProperty: "runner" }, message: "must have required property 'runner'" };
          if (vErrors === null) {
            vErrors = [err432];
          } else {
            vErrors.push(err432);
          }
          errors++;
        }
        if (data167.longest_job_seconds === void 0) {
          const err433 = { instancePath: instancePath + "/jobs", schemaPath: "#/properties/jobs/required", keyword: "required", params: { missingProperty: "longest_job_seconds" }, message: "must have required property 'longest_job_seconds'" };
          if (vErrors === null) {
            vErrors = [err433];
          } else {
            vErrors.push(err433);
          }
          errors++;
        }
        if (data167.schedules === void 0) {
          const err434 = { instancePath: instancePath + "/jobs", schemaPath: "#/properties/jobs/required", keyword: "required", params: { missingProperty: "schedules" }, message: "must have required property 'schedules'" };
          if (vErrors === null) {
            vErrors = [err434];
          } else {
            vErrors.push(err434);
          }
          errors++;
        }
        for (const key42 in data167) {
          const _errs495 = errors;
          if (typeof key42 !== "string") {
            const err435 = { instancePath: instancePath + "/jobs", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key42 };
            if (vErrors === null) {
              vErrors = [err435];
            } else {
              vErrors.push(err435);
            }
            errors++;
          }
          const _errs498 = errors;
          const _errs499 = errors;
          if (typeof key42 === "string") {
            if (!pattern4.test(key42)) {
              const err436 = {};
              if (vErrors === null) {
                vErrors = [err436];
              } else {
                vErrors.push(err436);
              }
              errors++;
            }
          }
          var valid265 = _errs499 === errors;
          if (valid265) {
            const err437 = { instancePath: instancePath + "/jobs", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key42 };
            if (vErrors === null) {
              vErrors = [err437];
            } else {
              vErrors.push(err437);
            }
            errors++;
          } else {
            errors = _errs498;
            if (vErrors !== null) {
              if (_errs498) {
                vErrors.length = _errs498;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key42 === "string") {
            if (!pattern5.test(key42)) {
              const err438 = { instancePath: instancePath + "/jobs", schemaPath: "#/properties/jobs/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key42 };
              if (vErrors === null) {
                vErrors = [err438];
              } else {
                vErrors.push(err438);
              }
              errors++;
            }
          }
          var valid263 = _errs495 === errors;
          if (!valid263) {
            const err439 = { instancePath: instancePath + "/jobs", schemaPath: "#/properties/jobs/propertyNames", keyword: "propertyNames", params: { propertyName: key42 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err439];
            } else {
              vErrors.push(err439);
            }
            errors++;
          }
        }
        for (const key43 in data167) {
          if (!(key43 === "library" || key43 === "runner" || key43 === "longest_job_seconds" || key43 === "schedules" || pattern98.test(key43))) {
            if (!validate21(data167[key43], { instancePath: instancePath + "/jobs/" + key43.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data167, parentDataProperty: key43, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data167.library !== void 0) {
          let data169 = data167.library;
          if (typeof data169 !== "string") {
            const err440 = { instancePath: instancePath + "/jobs/library", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err440];
            } else {
              vErrors.push(err440);
            }
            errors++;
          }
          const _errs507 = errors;
          const _errs508 = errors;
          if (typeof data169 === "string") {
            if (!pattern4.test(data169)) {
              const err441 = {};
              if (vErrors === null) {
                vErrors = [err441];
              } else {
                vErrors.push(err441);
              }
              errors++;
            }
          }
          var valid270 = _errs508 === errors;
          if (valid270) {
            const err442 = { instancePath: instancePath + "/jobs/library", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err442];
            } else {
              vErrors.push(err442);
            }
            errors++;
          } else {
            errors = _errs507;
            if (vErrors !== null) {
              if (_errs507) {
                vErrors.length = _errs507;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data169 === "string") {
            if (func2(data169) < 1) {
              const err443 = { instancePath: instancePath + "/jobs/library", schemaPath: "#/properties/jobs/properties/library/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err443];
              } else {
                vErrors.push(err443);
              }
              errors++;
            }
          } else {
            const err444 = { instancePath: instancePath + "/jobs/library", schemaPath: "#/properties/jobs/properties/library/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err444];
            } else {
              vErrors.push(err444);
            }
            errors++;
          }
        }
        if (data167.runner !== void 0) {
          let data170 = data167.runner;
          if (typeof data170 !== "string") {
            const err445 = { instancePath: instancePath + "/jobs/runner", schemaPath: "#/properties/jobs/properties/runner/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err445];
            } else {
              vErrors.push(err445);
            }
            errors++;
          }
          if (!(data170 === "worker" || data170 === "in-app" || data170 === "host-tick")) {
            const err446 = { instancePath: instancePath + "/jobs/runner", schemaPath: "#/properties/jobs/properties/runner/enum", keyword: "enum", params: { allowedValues: schema31.properties.jobs.properties.runner.enum }, message: "must be equal to one of the allowed values" };
            if (vErrors === null) {
              vErrors = [err446];
            } else {
              vErrors.push(err446);
            }
            errors++;
          }
          if (typeof data170 !== "string") {
            const err447 = { instancePath: instancePath + "/jobs/runner", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err447];
            } else {
              vErrors.push(err447);
            }
            errors++;
          }
          const _errs514 = errors;
          const _errs515 = errors;
          if (typeof data170 === "string") {
            if (!pattern4.test(data170)) {
              const err448 = {};
              if (vErrors === null) {
                vErrors = [err448];
              } else {
                vErrors.push(err448);
              }
              errors++;
            }
          }
          var valid273 = _errs515 === errors;
          if (valid273) {
            const err449 = { instancePath: instancePath + "/jobs/runner", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err449];
            } else {
              vErrors.push(err449);
            }
            errors++;
          } else {
            errors = _errs514;
            if (vErrors !== null) {
              if (_errs514) {
                vErrors.length = _errs514;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (data167.longest_job_seconds !== void 0) {
          let data171 = data167.longest_job_seconds;
          if (!(typeof data171 == "number" && (!(data171 % 1) && !isNaN(data171)) && isFinite(data171))) {
            const err450 = { instancePath: instancePath + "/jobs/longest_job_seconds", schemaPath: "#/properties/jobs/properties/longest_job_seconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            if (vErrors === null) {
              vErrors = [err450];
            } else {
              vErrors.push(err450);
            }
            errors++;
          }
          if (typeof data171 == "number" && isFinite(data171)) {
            if (data171 < 1 || isNaN(data171)) {
              const err451 = { instancePath: instancePath + "/jobs/longest_job_seconds", schemaPath: "#/properties/jobs/properties/longest_job_seconds/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
              if (vErrors === null) {
                vErrors = [err451];
              } else {
                vErrors.push(err451);
              }
              errors++;
            }
          }
        }
        if (data167.schedules !== void 0) {
          let data172 = data167.schedules;
          if (Array.isArray(data172)) {
            const len24 = data172.length;
            for (let i27 = 0; i27 < len24; i27++) {
              let data173 = data172[i27];
              if (data173 && typeof data173 == "object" && !Array.isArray(data173)) {
                if (data173.name === void 0) {
                  const err452 = { instancePath: instancePath + "/jobs/schedules/" + i27, schemaPath: "#/properties/jobs/properties/schedules/items/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                  if (vErrors === null) {
                    vErrors = [err452];
                  } else {
                    vErrors.push(err452);
                  }
                  errors++;
                }
                if (data173.cron === void 0) {
                  const err453 = { instancePath: instancePath + "/jobs/schedules/" + i27, schemaPath: "#/properties/jobs/properties/schedules/items/required", keyword: "required", params: { missingProperty: "cron" }, message: "must have required property 'cron'" };
                  if (vErrors === null) {
                    vErrors = [err453];
                  } else {
                    vErrors.push(err453);
                  }
                  errors++;
                }
                for (const key44 in data173) {
                  const _errs522 = errors;
                  if (typeof key44 !== "string") {
                    const err454 = { instancePath: instancePath + "/jobs/schedules/" + i27, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key44 };
                    if (vErrors === null) {
                      vErrors = [err454];
                    } else {
                      vErrors.push(err454);
                    }
                    errors++;
                  }
                  const _errs525 = errors;
                  const _errs526 = errors;
                  if (typeof key44 === "string") {
                    if (!pattern4.test(key44)) {
                      const err455 = {};
                      if (vErrors === null) {
                        vErrors = [err455];
                      } else {
                        vErrors.push(err455);
                      }
                      errors++;
                    }
                  }
                  var valid278 = _errs526 === errors;
                  if (valid278) {
                    const err456 = { instancePath: instancePath + "/jobs/schedules/" + i27, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key44 };
                    if (vErrors === null) {
                      vErrors = [err456];
                    } else {
                      vErrors.push(err456);
                    }
                    errors++;
                  } else {
                    errors = _errs525;
                    if (vErrors !== null) {
                      if (_errs525) {
                        vErrors.length = _errs525;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof key44 === "string") {
                    if (!pattern5.test(key44)) {
                      const err457 = { instancePath: instancePath + "/jobs/schedules/" + i27, schemaPath: "#/properties/jobs/properties/schedules/items/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key44 };
                      if (vErrors === null) {
                        vErrors = [err457];
                      } else {
                        vErrors.push(err457);
                      }
                      errors++;
                    }
                  }
                  var valid276 = _errs522 === errors;
                  if (!valid276) {
                    const err458 = { instancePath: instancePath + "/jobs/schedules/" + i27, schemaPath: "#/properties/jobs/properties/schedules/items/propertyNames", keyword: "propertyNames", params: { propertyName: key44 }, message: "property name must be valid" };
                    if (vErrors === null) {
                      vErrors = [err458];
                    } else {
                      vErrors.push(err458);
                    }
                    errors++;
                  }
                }
                for (const key45 in data173) {
                  if (!(key45 === "name" || key45 === "cron" || pattern103.test(key45))) {
                    if (!validate21(data173[key45], { instancePath: instancePath + "/jobs/schedules/" + i27 + "/" + key45.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data173, parentDataProperty: key45, rootData, dynamicAnchors })) {
                      vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                      errors = vErrors.length;
                    }
                  }
                }
                if (data173.name !== void 0) {
                  let data175 = data173.name;
                  if (typeof data175 !== "string") {
                    const err459 = { instancePath: instancePath + "/jobs/schedules/" + i27 + "/name", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err459];
                    } else {
                      vErrors.push(err459);
                    }
                    errors++;
                  }
                  const _errs534 = errors;
                  const _errs535 = errors;
                  if (typeof data175 === "string") {
                    if (!pattern4.test(data175)) {
                      const err460 = {};
                      if (vErrors === null) {
                        vErrors = [err460];
                      } else {
                        vErrors.push(err460);
                      }
                      errors++;
                    }
                  }
                  var valid283 = _errs535 === errors;
                  if (valid283) {
                    const err461 = { instancePath: instancePath + "/jobs/schedules/" + i27 + "/name", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err461];
                    } else {
                      vErrors.push(err461);
                    }
                    errors++;
                  } else {
                    errors = _errs534;
                    if (vErrors !== null) {
                      if (_errs534) {
                        vErrors.length = _errs534;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data175 === "string") {
                    if (func2(data175) < 1) {
                      const err462 = { instancePath: instancePath + "/jobs/schedules/" + i27 + "/name", schemaPath: "#/properties/jobs/properties/schedules/items/properties/name/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                      if (vErrors === null) {
                        vErrors = [err462];
                      } else {
                        vErrors.push(err462);
                      }
                      errors++;
                    }
                    if (!pattern17.test(data175)) {
                      const err463 = { instancePath: instancePath + "/jobs/schedules/" + i27 + "/name", schemaPath: "#/properties/jobs/properties/schedules/items/properties/name/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$" }, message: 'must match pattern "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$"' };
                      if (vErrors === null) {
                        vErrors = [err463];
                      } else {
                        vErrors.push(err463);
                      }
                      errors++;
                    }
                  } else {
                    const err464 = { instancePath: instancePath + "/jobs/schedules/" + i27 + "/name", schemaPath: "#/properties/jobs/properties/schedules/items/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err464];
                    } else {
                      vErrors.push(err464);
                    }
                    errors++;
                  }
                }
                if (data173.cron !== void 0) {
                  let data176 = data173.cron;
                  if (typeof data176 !== "string") {
                    const err465 = { instancePath: instancePath + "/jobs/schedules/" + i27 + "/cron", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err465];
                    } else {
                      vErrors.push(err465);
                    }
                    errors++;
                  }
                  const _errs541 = errors;
                  const _errs542 = errors;
                  if (typeof data176 === "string") {
                    if (!pattern4.test(data176)) {
                      const err466 = {};
                      if (vErrors === null) {
                        vErrors = [err466];
                      } else {
                        vErrors.push(err466);
                      }
                      errors++;
                    }
                  }
                  var valid286 = _errs542 === errors;
                  if (valid286) {
                    const err467 = { instancePath: instancePath + "/jobs/schedules/" + i27 + "/cron", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err467];
                    } else {
                      vErrors.push(err467);
                    }
                    errors++;
                  } else {
                    errors = _errs541;
                    if (vErrors !== null) {
                      if (_errs541) {
                        vErrors.length = _errs541;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data176 === "string") {
                    if (func2(data176) < 1) {
                      const err468 = { instancePath: instancePath + "/jobs/schedules/" + i27 + "/cron", schemaPath: "#/properties/jobs/properties/schedules/items/properties/cron/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                      if (vErrors === null) {
                        vErrors = [err468];
                      } else {
                        vErrors.push(err468);
                      }
                      errors++;
                    }
                    if (!pattern107.test(data176)) {
                      const err469 = { instancePath: instancePath + "/jobs/schedules/" + i27 + "/cron", schemaPath: "#/properties/jobs/properties/schedules/items/properties/cron/pattern", keyword: "pattern", params: { pattern: "^\\S+(?:[ \\t]+\\S+){4}$" }, message: 'must match pattern "^\\S+(?:[ \\t]+\\S+){4}$"' };
                      if (vErrors === null) {
                        vErrors = [err469];
                      } else {
                        vErrors.push(err469);
                      }
                      errors++;
                    }
                  } else {
                    const err470 = { instancePath: instancePath + "/jobs/schedules/" + i27 + "/cron", schemaPath: "#/properties/jobs/properties/schedules/items/properties/cron/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err470];
                    } else {
                      vErrors.push(err470);
                    }
                    errors++;
                  }
                }
                for (const key46 in data173) {
                  if (pattern103.test(key46)) {
                    const err471 = { instancePath: instancePath + "/jobs/schedules/" + i27 + "/" + key46.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/jobs/properties/schedules/items/patternProperties/%5E(%3F!(%3F%3Aname%7Ccron)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                    if (vErrors === null) {
                      vErrors = [err471];
                    } else {
                      vErrors.push(err471);
                    }
                    errors++;
                  }
                }
              } else {
                const err472 = { instancePath: instancePath + "/jobs/schedules/" + i27, schemaPath: "#/properties/jobs/properties/schedules/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                if (vErrors === null) {
                  vErrors = [err472];
                } else {
                  vErrors.push(err472);
                }
                errors++;
              }
            }
          } else {
            const err473 = { instancePath: instancePath + "/jobs/schedules", schemaPath: "#/properties/jobs/properties/schedules/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            if (vErrors === null) {
              vErrors = [err473];
            } else {
              vErrors.push(err473);
            }
            errors++;
          }
        }
        for (const key47 in data167) {
          if (pattern98.test(key47)) {
            const err474 = { instancePath: instancePath + "/jobs/" + key47.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/jobs/patternProperties/%5E(%3F!(%3F%3Alibrary%7Crunner%7Clongest_job_seconds%7Cschedules)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err474];
            } else {
              vErrors.push(err474);
            }
            errors++;
          }
        }
      } else {
        const err475 = { instancePath: instancePath + "/jobs", schemaPath: "#/properties/jobs/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err475];
        } else {
          vErrors.push(err475);
        }
        errors++;
      }
    }
    if (data.sign_in !== void 0) {
      let data179 = data.sign_in;
      if (data179 && typeof data179 == "object" && !Array.isArray(data179)) {
        if (data179.staff === void 0) {
          const err476 = { instancePath: instancePath + "/sign_in", schemaPath: "#/properties/sign_in/required", keyword: "required", params: { missingProperty: "staff" }, message: "must have required property 'staff'" };
          if (vErrors === null) {
            vErrors = [err476];
          } else {
            vErrors.push(err476);
          }
          errors++;
        }
        if (data179.outsiders === void 0) {
          const err477 = { instancePath: instancePath + "/sign_in", schemaPath: "#/properties/sign_in/required", keyword: "required", params: { missingProperty: "outsiders" }, message: "must have required property 'outsiders'" };
          if (vErrors === null) {
            vErrors = [err477];
          } else {
            vErrors.push(err477);
          }
          errors++;
        }
        for (const key48 in data179) {
          const _errs545 = errors;
          if (typeof key48 !== "string") {
            const err478 = { instancePath: instancePath + "/sign_in", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key48 };
            if (vErrors === null) {
              vErrors = [err478];
            } else {
              vErrors.push(err478);
            }
            errors++;
          }
          const _errs548 = errors;
          const _errs549 = errors;
          if (typeof key48 === "string") {
            if (!pattern4.test(key48)) {
              const err479 = {};
              if (vErrors === null) {
                vErrors = [err479];
              } else {
                vErrors.push(err479);
              }
              errors++;
            }
          }
          var valid291 = _errs549 === errors;
          if (valid291) {
            const err480 = { instancePath: instancePath + "/sign_in", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key48 };
            if (vErrors === null) {
              vErrors = [err480];
            } else {
              vErrors.push(err480);
            }
            errors++;
          } else {
            errors = _errs548;
            if (vErrors !== null) {
              if (_errs548) {
                vErrors.length = _errs548;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key48 === "string") {
            if (!pattern5.test(key48)) {
              const err481 = { instancePath: instancePath + "/sign_in", schemaPath: "#/properties/sign_in/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key48 };
              if (vErrors === null) {
                vErrors = [err481];
              } else {
                vErrors.push(err481);
              }
              errors++;
            }
          }
          var valid289 = _errs545 === errors;
          if (!valid289) {
            const err482 = { instancePath: instancePath + "/sign_in", schemaPath: "#/properties/sign_in/propertyNames", keyword: "propertyNames", params: { propertyName: key48 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err482];
            } else {
              vErrors.push(err482);
            }
            errors++;
          }
        }
        for (const key49 in data179) {
          if (!(key49 === "staff" || key49 === "outsiders" || key49 === "staff_provider" || key49 === "public_origin_env" || key49 === "configuration" || key49 === "secret_files" || key49 === "host_setup" || key49 === "email_link" || pattern112.test(key49))) {
            if (!validate21(data179[key49], { instancePath: instancePath + "/sign_in/" + key49.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data179, parentDataProperty: key49, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data179.staff !== void 0) {
          let data181 = data179.staff;
          const _errs553 = errors;
          let valid294 = false;
          const _errs554 = errors;
          if (data181 && typeof data181 == "object" && !Array.isArray(data181)) {
            if (data181.provider === void 0) {
              const err483 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/required", keyword: "required", params: { missingProperty: "provider" }, message: "must have required property 'provider'" };
              if (vErrors === null) {
                vErrors = [err483];
              } else {
                vErrors.push(err483);
              }
              errors++;
            }
            if (data181.directory === void 0) {
              const err484 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/required", keyword: "required", params: { missingProperty: "directory" }, message: "must have required property 'directory'" };
              if (vErrors === null) {
                vErrors = [err484];
              } else {
                vErrors.push(err484);
              }
              errors++;
            }
            if (data181.outside_refused_test === void 0) {
              const err485 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/required", keyword: "required", params: { missingProperty: "outside_refused_test" }, message: "must have required property 'outside_refused_test'" };
              if (vErrors === null) {
                vErrors = [err485];
              } else {
                vErrors.push(err485);
              }
              errors++;
            }
            for (const key50 in data181) {
              const _errs556 = errors;
              if (typeof key50 !== "string") {
                const err486 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key50 };
                if (vErrors === null) {
                  vErrors = [err486];
                } else {
                  vErrors.push(err486);
                }
                errors++;
              }
              const _errs559 = errors;
              const _errs560 = errors;
              if (typeof key50 === "string") {
                if (!pattern4.test(key50)) {
                  const err487 = {};
                  if (vErrors === null) {
                    vErrors = [err487];
                  } else {
                    vErrors.push(err487);
                  }
                  errors++;
                }
              }
              var valid297 = _errs560 === errors;
              if (valid297) {
                const err488 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key50 };
                if (vErrors === null) {
                  vErrors = [err488];
                } else {
                  vErrors.push(err488);
                }
                errors++;
              } else {
                errors = _errs559;
                if (vErrors !== null) {
                  if (_errs559) {
                    vErrors.length = _errs559;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key50 === "string") {
                if (!pattern5.test(key50)) {
                  const err489 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key50 };
                  if (vErrors === null) {
                    vErrors = [err489];
                  } else {
                    vErrors.push(err489);
                  }
                  errors++;
                }
              }
              var valid295 = _errs556 === errors;
              if (!valid295) {
                const err490 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/propertyNames", keyword: "propertyNames", params: { propertyName: key50 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err490];
                } else {
                  vErrors.push(err490);
                }
                errors++;
              }
            }
            for (const key51 in data181) {
              if (!(key51 === "provider" || key51 === "directory" || key51 === "outside_refused_test" || key51 === "redirect_path" || pattern115.test(key51))) {
                if (!validate21(data181[key51], { instancePath: instancePath + "/sign_in/staff/" + key51.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data181, parentDataProperty: key51, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data181.provider !== void 0) {
              let data183 = data181.provider;
              if (typeof data183 !== "string") {
                const err491 = { instancePath: instancePath + "/sign_in/staff/provider", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/properties/provider/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err491];
                } else {
                  vErrors.push(err491);
                }
                errors++;
              }
              if (!(data183 === "entra" || data183 === "google" || data183 === "oidc")) {
                const err492 = { instancePath: instancePath + "/sign_in/staff/provider", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/properties/provider/enum", keyword: "enum", params: { allowedValues: schema31.properties.sign_in.properties.staff.anyOf[0].properties.provider.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err492];
                } else {
                  vErrors.push(err492);
                }
                errors++;
              }
              if (typeof data183 !== "string") {
                const err493 = { instancePath: instancePath + "/sign_in/staff/provider", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err493];
                } else {
                  vErrors.push(err493);
                }
                errors++;
              }
              const _errs568 = errors;
              const _errs569 = errors;
              if (typeof data183 === "string") {
                if (!pattern4.test(data183)) {
                  const err494 = {};
                  if (vErrors === null) {
                    vErrors = [err494];
                  } else {
                    vErrors.push(err494);
                  }
                  errors++;
                }
              }
              var valid302 = _errs569 === errors;
              if (valid302) {
                const err495 = { instancePath: instancePath + "/sign_in/staff/provider", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err495];
                } else {
                  vErrors.push(err495);
                }
                errors++;
              } else {
                errors = _errs568;
                if (vErrors !== null) {
                  if (_errs568) {
                    vErrors.length = _errs568;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
            if (data181.directory !== void 0) {
              let data184 = data181.directory;
              if (typeof data184 !== "string") {
                const err496 = { instancePath: instancePath + "/sign_in/staff/directory", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err496];
                } else {
                  vErrors.push(err496);
                }
                errors++;
              }
              const _errs575 = errors;
              const _errs576 = errors;
              if (typeof data184 === "string") {
                if (!pattern4.test(data184)) {
                  const err497 = {};
                  if (vErrors === null) {
                    vErrors = [err497];
                  } else {
                    vErrors.push(err497);
                  }
                  errors++;
                }
              }
              var valid305 = _errs576 === errors;
              if (valid305) {
                const err498 = { instancePath: instancePath + "/sign_in/staff/directory", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err498];
                } else {
                  vErrors.push(err498);
                }
                errors++;
              } else {
                errors = _errs575;
                if (vErrors !== null) {
                  if (_errs575) {
                    vErrors.length = _errs575;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data184 === "string") {
                if (func2(data184) < 1) {
                  const err499 = { instancePath: instancePath + "/sign_in/staff/directory", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/properties/directory/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err499];
                  } else {
                    vErrors.push(err499);
                  }
                  errors++;
                }
              } else {
                const err500 = { instancePath: instancePath + "/sign_in/staff/directory", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/properties/directory/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err500];
                } else {
                  vErrors.push(err500);
                }
                errors++;
              }
            }
            if (data181.outside_refused_test !== void 0) {
              if (!validate25(data181.outside_refused_test, { instancePath: instancePath + "/sign_in/staff/outside_refused_test", parentData: data181, parentDataProperty: "outside_refused_test", rootData, dynamicAnchors })) {
                vErrors = vErrors === null ? validate25.errors : vErrors.concat(validate25.errors);
                errors = vErrors.length;
              }
            }
            if (data181.redirect_path !== void 0) {
              let data186 = data181.redirect_path;
              if (typeof data186 !== "string") {
                const err501 = { instancePath: instancePath + "/sign_in/staff/redirect_path", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err501];
                } else {
                  vErrors.push(err501);
                }
                errors++;
              }
              const _errs583 = errors;
              const _errs584 = errors;
              if (typeof data186 === "string") {
                if (!pattern4.test(data186)) {
                  const err502 = {};
                  if (vErrors === null) {
                    vErrors = [err502];
                  } else {
                    vErrors.push(err502);
                  }
                  errors++;
                }
              }
              var valid308 = _errs584 === errors;
              if (valid308) {
                const err503 = { instancePath: instancePath + "/sign_in/staff/redirect_path", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err503];
                } else {
                  vErrors.push(err503);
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
              if (typeof data186 === "string") {
                if (func2(data186) < 1) {
                  const err504 = { instancePath: instancePath + "/sign_in/staff/redirect_path", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/properties/redirect_path/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err504];
                  } else {
                    vErrors.push(err504);
                  }
                  errors++;
                }
                if (!pattern50.test(data186)) {
                  const err505 = { instancePath: instancePath + "/sign_in/staff/redirect_path", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/properties/redirect_path/pattern", keyword: "pattern", params: { pattern: "^/[^\\s?#]*$" }, message: 'must match pattern "^/[^\\s?#]*$"' };
                  if (vErrors === null) {
                    vErrors = [err505];
                  } else {
                    vErrors.push(err505);
                  }
                  errors++;
                }
              } else {
                const err506 = { instancePath: instancePath + "/sign_in/staff/redirect_path", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/properties/redirect_path/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err506];
                } else {
                  vErrors.push(err506);
                }
                errors++;
              }
            }
            for (const key52 in data181) {
              if (pattern115.test(key52)) {
                const err507 = { instancePath: instancePath + "/sign_in/staff/" + key52.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/patternProperties/%5E(%3F!(%3F%3Aprovider%7Cdirectory%7Coutside_refused_test%7Credirect_path)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err507];
                } else {
                  vErrors.push(err507);
                }
                errors++;
              }
            }
          } else {
            const err508 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err508];
            } else {
              vErrors.push(err508);
            }
            errors++;
          }
          var _valid12 = _errs554 === errors;
          valid294 = valid294 || _valid12;
          const _errs585 = errors;
          if (data181 !== null) {
            const err509 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
            if (vErrors === null) {
              vErrors = [err509];
            } else {
              vErrors.push(err509);
            }
            errors++;
          }
          var _valid12 = _errs585 === errors;
          valid294 = valid294 || _valid12;
          if (!valid294) {
            const err510 = { instancePath: instancePath + "/sign_in/staff", schemaPath: "#/properties/sign_in/properties/staff/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
            if (vErrors === null) {
              vErrors = [err510];
            } else {
              vErrors.push(err510);
            }
            errors++;
          } else {
            errors = _errs553;
            if (vErrors !== null) {
              if (_errs553) {
                vErrors.length = _errs553;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (data179.outsiders !== void 0) {
          let data188 = data179.outsiders;
          if (typeof data188 !== "string") {
            const err511 = { instancePath: instancePath + "/sign_in/outsiders", schemaPath: "#/properties/sign_in/properties/outsiders/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err511];
            } else {
              vErrors.push(err511);
            }
            errors++;
          }
          if (!(data188 === "email-link" || data188 === "none")) {
            const err512 = { instancePath: instancePath + "/sign_in/outsiders", schemaPath: "#/properties/sign_in/properties/outsiders/enum", keyword: "enum", params: { allowedValues: schema31.properties.sign_in.properties.outsiders.enum }, message: "must be equal to one of the allowed values" };
            if (vErrors === null) {
              vErrors = [err512];
            } else {
              vErrors.push(err512);
            }
            errors++;
          }
          if (typeof data188 !== "string") {
            const err513 = { instancePath: instancePath + "/sign_in/outsiders", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err513];
            } else {
              vErrors.push(err513);
            }
            errors++;
          }
          const _errs592 = errors;
          const _errs593 = errors;
          if (typeof data188 === "string") {
            if (!pattern4.test(data188)) {
              const err514 = {};
              if (vErrors === null) {
                vErrors = [err514];
              } else {
                vErrors.push(err514);
              }
              errors++;
            }
          }
          var valid312 = _errs593 === errors;
          if (valid312) {
            const err515 = { instancePath: instancePath + "/sign_in/outsiders", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err515];
            } else {
              vErrors.push(err515);
            }
            errors++;
          } else {
            errors = _errs592;
            if (vErrors !== null) {
              if (_errs592) {
                vErrors.length = _errs592;
              } else {
                vErrors = null;
              }
            }
          }
        }
        if (data179.staff_provider !== void 0) {
          let data189 = data179.staff_provider;
          if (!(data189 === "none" || data189 === "microsoft" || data189 === "google" || data189 === "oidc")) {
            const err516 = { instancePath: instancePath + "/sign_in/staff_provider", schemaPath: "#/properties/sign_in/properties/staff_provider/enum", keyword: "enum", params: { allowedValues: schema31.properties.sign_in.properties.staff_provider.enum }, message: "must be equal to one of the allowed values" };
            if (vErrors === null) {
              vErrors = [err516];
            } else {
              vErrors.push(err516);
            }
            errors++;
          }
        }
        if (data179.public_origin_env !== void 0) {
          let data190 = data179.public_origin_env;
          if (typeof data190 !== "string") {
            const err517 = { instancePath: instancePath + "/sign_in/public_origin_env", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err517];
            } else {
              vErrors.push(err517);
            }
            errors++;
          }
          const _errs600 = errors;
          const _errs601 = errors;
          if (typeof data190 === "string") {
            if (!pattern4.test(data190)) {
              const err518 = {};
              if (vErrors === null) {
                vErrors = [err518];
              } else {
                vErrors.push(err518);
              }
              errors++;
            }
          }
          var valid315 = _errs601 === errors;
          if (valid315) {
            const err519 = { instancePath: instancePath + "/sign_in/public_origin_env", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err519];
            } else {
              vErrors.push(err519);
            }
            errors++;
          } else {
            errors = _errs600;
            if (vErrors !== null) {
              if (_errs600) {
                vErrors.length = _errs600;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data190 === "string") {
            if (!pattern53.test(data190)) {
              const err520 = { instancePath: instancePath + "/sign_in/public_origin_env", schemaPath: "#/properties/sign_in/properties/public_origin_env/pattern", keyword: "pattern", params: { pattern: "^[A-Z][A-Z0-9_]*$" }, message: 'must match pattern "^[A-Z][A-Z0-9_]*$"' };
              if (vErrors === null) {
                vErrors = [err520];
              } else {
                vErrors.push(err520);
              }
              errors++;
            }
          } else {
            const err521 = { instancePath: instancePath + "/sign_in/public_origin_env", schemaPath: "#/properties/sign_in/properties/public_origin_env/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err521];
            } else {
              vErrors.push(err521);
            }
            errors++;
          }
        }
        if (data179.configuration !== void 0) {
          let data191 = data179.configuration;
          if (data191 && typeof data191 == "object" && !Array.isArray(data191)) {
            if (Object.keys(data191).length < 1) {
              const err522 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/properties/sign_in/properties/configuration/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
              if (vErrors === null) {
                vErrors = [err522];
              } else {
                vErrors.push(err522);
              }
              errors++;
            }
            for (const key53 in data191) {
              const _errs604 = errors;
              if (typeof key53 !== "string") {
                const err523 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key53 };
                if (vErrors === null) {
                  vErrors = [err523];
                } else {
                  vErrors.push(err523);
                }
                errors++;
              }
              const _errs609 = errors;
              const _errs610 = errors;
              if (typeof key53 === "string") {
                if (!pattern4.test(key53)) {
                  const err524 = {};
                  if (vErrors === null) {
                    vErrors = [err524];
                  } else {
                    vErrors.push(err524);
                  }
                  errors++;
                }
              }
              var valid319 = _errs610 === errors;
              if (valid319) {
                const err525 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key53 };
                if (vErrors === null) {
                  vErrors = [err525];
                } else {
                  vErrors.push(err525);
                }
                errors++;
              } else {
                errors = _errs609;
                if (vErrors !== null) {
                  if (_errs609) {
                    vErrors.length = _errs609;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key53 === "string") {
                if (!pattern125.test(key53)) {
                  const err526 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/properties/sign_in/properties/configuration/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[A-Z][A-Z0-9_]{0,63}$" }, message: 'must match pattern "^[A-Z][A-Z0-9_]{0,63}$"', propertyName: key53 };
                  if (vErrors === null) {
                    vErrors = [err526];
                  } else {
                    vErrors.push(err526);
                  }
                  errors++;
                }
              } else {
                const err527 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/properties/sign_in/properties/configuration/propertyNames/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key53 };
                if (vErrors === null) {
                  vErrors = [err527];
                } else {
                  vErrors.push(err527);
                }
                errors++;
              }
              var valid316 = _errs604 === errors;
              if (!valid316) {
                const err528 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/properties/sign_in/properties/configuration/propertyNames", keyword: "propertyNames", params: { propertyName: key53 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err528];
                } else {
                  vErrors.push(err528);
                }
                errors++;
              }
            }
            for (const key54 in data191) {
              let data192 = data191[key54];
              if (typeof data192 !== "string") {
                const err529 = { instancePath: instancePath + "/sign_in/configuration/" + key54.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err529];
                } else {
                  vErrors.push(err529);
                }
                errors++;
              }
              const _errs617 = errors;
              const _errs618 = errors;
              if (typeof data192 === "string") {
                if (!pattern4.test(data192)) {
                  const err530 = {};
                  if (vErrors === null) {
                    vErrors = [err530];
                  } else {
                    vErrors.push(err530);
                  }
                  errors++;
                }
              }
              var valid323 = _errs618 === errors;
              if (valid323) {
                const err531 = { instancePath: instancePath + "/sign_in/configuration/" + key54.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err531];
                } else {
                  vErrors.push(err531);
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
              if (typeof data192 === "string") {
                if (func2(data192) < 1) {
                  const err532 = { instancePath: instancePath + "/sign_in/configuration/" + key54.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/configuration/additionalProperties/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err532];
                  } else {
                    vErrors.push(err532);
                  }
                  errors++;
                }
              } else {
                const err533 = { instancePath: instancePath + "/sign_in/configuration/" + key54.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/configuration/additionalProperties/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err533];
                } else {
                  vErrors.push(err533);
                }
                errors++;
              }
            }
          } else {
            const err534 = { instancePath: instancePath + "/sign_in/configuration", schemaPath: "#/properties/sign_in/properties/configuration/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err534];
            } else {
              vErrors.push(err534);
            }
            errors++;
          }
        }
        if (data179.secret_files !== void 0) {
          let data193 = data179.secret_files;
          if (Array.isArray(data193)) {
            if (data193.length < 1) {
              const err535 = { instancePath: instancePath + "/sign_in/secret_files", schemaPath: "#/properties/sign_in/properties/secret_files/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
              if (vErrors === null) {
                vErrors = [err535];
              } else {
                vErrors.push(err535);
              }
              errors++;
            }
            const len25 = data193.length;
            for (let i28 = 0; i28 < len25; i28++) {
              let data194 = data193[i28];
              if (data194 && typeof data194 == "object" && !Array.isArray(data194)) {
                if (data194.name === void 0) {
                  const err536 = { instancePath: instancePath + "/sign_in/secret_files/" + i28, schemaPath: "#/properties/sign_in/properties/secret_files/items/required", keyword: "required", params: { missingProperty: "name" }, message: "must have required property 'name'" };
                  if (vErrors === null) {
                    vErrors = [err536];
                  } else {
                    vErrors.push(err536);
                  }
                  errors++;
                }
                if (data194.required_when === void 0) {
                  const err537 = { instancePath: instancePath + "/sign_in/secret_files/" + i28, schemaPath: "#/properties/sign_in/properties/secret_files/items/required", keyword: "required", params: { missingProperty: "required_when" }, message: "must have required property 'required_when'" };
                  if (vErrors === null) {
                    vErrors = [err537];
                  } else {
                    vErrors.push(err537);
                  }
                  errors++;
                }
                if (data194.description === void 0) {
                  const err538 = { instancePath: instancePath + "/sign_in/secret_files/" + i28, schemaPath: "#/properties/sign_in/properties/secret_files/items/required", keyword: "required", params: { missingProperty: "description" }, message: "must have required property 'description'" };
                  if (vErrors === null) {
                    vErrors = [err538];
                  } else {
                    vErrors.push(err538);
                  }
                  errors++;
                }
                for (const key55 in data194) {
                  if (!(key55 === "name" || key55 === "required_when" || key55 === "description" || pattern127.test(key55))) {
                    const err539 = { instancePath: instancePath + "/sign_in/secret_files/" + i28, schemaPath: "#/properties/sign_in/properties/secret_files/items/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key55 }, message: "must NOT have additional properties" };
                    if (vErrors === null) {
                      vErrors = [err539];
                    } else {
                      vErrors.push(err539);
                    }
                    errors++;
                  }
                }
                if (data194.name !== void 0) {
                  let data195 = data194.name;
                  if (typeof data195 !== "string") {
                    const err540 = { instancePath: instancePath + "/sign_in/secret_files/" + i28 + "/name", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err540];
                    } else {
                      vErrors.push(err540);
                    }
                    errors++;
                  }
                  const _errs629 = errors;
                  const _errs630 = errors;
                  if (typeof data195 === "string") {
                    if (!pattern4.test(data195)) {
                      const err541 = {};
                      if (vErrors === null) {
                        vErrors = [err541];
                      } else {
                        vErrors.push(err541);
                      }
                      errors++;
                    }
                  }
                  var valid329 = _errs630 === errors;
                  if (valid329) {
                    const err542 = { instancePath: instancePath + "/sign_in/secret_files/" + i28 + "/name", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err542];
                    } else {
                      vErrors.push(err542);
                    }
                    errors++;
                  } else {
                    errors = _errs629;
                    if (vErrors !== null) {
                      if (_errs629) {
                        vErrors.length = _errs629;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data195 === "string") {
                    if (!pattern53.test(data195)) {
                      const err543 = { instancePath: instancePath + "/sign_in/secret_files/" + i28 + "/name", schemaPath: "#/properties/sign_in/properties/secret_files/items/properties/name/pattern", keyword: "pattern", params: { pattern: "^[A-Z][A-Z0-9_]*$" }, message: 'must match pattern "^[A-Z][A-Z0-9_]*$"' };
                      if (vErrors === null) {
                        vErrors = [err543];
                      } else {
                        vErrors.push(err543);
                      }
                      errors++;
                    }
                  } else {
                    const err544 = { instancePath: instancePath + "/sign_in/secret_files/" + i28 + "/name", schemaPath: "#/properties/sign_in/properties/secret_files/items/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err544];
                    } else {
                      vErrors.push(err544);
                    }
                    errors++;
                  }
                }
                if (data194.required_when !== void 0) {
                  let data196 = data194.required_when;
                  if (!(data196 === "always" || data196 === "staff" || data196 === "smtp-auth")) {
                    const err545 = { instancePath: instancePath + "/sign_in/secret_files/" + i28 + "/required_when", schemaPath: "#/properties/sign_in/properties/secret_files/items/properties/required_when/enum", keyword: "enum", params: { allowedValues: schema31.properties.sign_in.properties.secret_files.items.properties.required_when.enum }, message: "must be equal to one of the allowed values" };
                    if (vErrors === null) {
                      vErrors = [err545];
                    } else {
                      vErrors.push(err545);
                    }
                    errors++;
                  }
                }
                if (data194.description !== void 0) {
                  let data197 = data194.description;
                  if (typeof data197 !== "string") {
                    const err546 = { instancePath: instancePath + "/sign_in/secret_files/" + i28 + "/description", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err546];
                    } else {
                      vErrors.push(err546);
                    }
                    errors++;
                  }
                  const _errs637 = errors;
                  const _errs638 = errors;
                  if (typeof data197 === "string") {
                    if (!pattern4.test(data197)) {
                      const err547 = {};
                      if (vErrors === null) {
                        vErrors = [err547];
                      } else {
                        vErrors.push(err547);
                      }
                      errors++;
                    }
                  }
                  var valid332 = _errs638 === errors;
                  if (valid332) {
                    const err548 = { instancePath: instancePath + "/sign_in/secret_files/" + i28 + "/description", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err548];
                    } else {
                      vErrors.push(err548);
                    }
                    errors++;
                  } else {
                    errors = _errs637;
                    if (vErrors !== null) {
                      if (_errs637) {
                        vErrors.length = _errs637;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data197 === "string") {
                    if (func2(data197) < 1) {
                      const err549 = { instancePath: instancePath + "/sign_in/secret_files/" + i28 + "/description", schemaPath: "#/properties/sign_in/properties/secret_files/items/properties/description/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                      if (vErrors === null) {
                        vErrors = [err549];
                      } else {
                        vErrors.push(err549);
                      }
                      errors++;
                    }
                  } else {
                    const err550 = { instancePath: instancePath + "/sign_in/secret_files/" + i28 + "/description", schemaPath: "#/properties/sign_in/properties/secret_files/items/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err550];
                    } else {
                      vErrors.push(err550);
                    }
                    errors++;
                  }
                }
                for (const key56 in data194) {
                  if (pattern127.test(key56)) {
                    const err551 = { instancePath: instancePath + "/sign_in/secret_files/" + i28 + "/" + key56.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/secret_files/items/patternProperties/%5E(%3F!(%3F%3Aname%7Crequired_when%7Cdescription)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                    if (vErrors === null) {
                      vErrors = [err551];
                    } else {
                      vErrors.push(err551);
                    }
                    errors++;
                  }
                }
              } else {
                const err552 = { instancePath: instancePath + "/sign_in/secret_files/" + i28, schemaPath: "#/properties/sign_in/properties/secret_files/items/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                if (vErrors === null) {
                  vErrors = [err552];
                } else {
                  vErrors.push(err552);
                }
                errors++;
              }
            }
            let i29 = data193.length;
            let j3;
            if (i29 > 1) {
              outer0: for (; i29--; ) {
                for (j3 = i29; j3--; ) {
                  if (func0(data193[i29], data193[j3])) {
                    const err553 = { instancePath: instancePath + "/sign_in/secret_files", schemaPath: "#/properties/sign_in/properties/secret_files/uniqueItems", keyword: "uniqueItems", params: { i: i29, j: j3 }, message: "must NOT have duplicate items (items ## " + j3 + " and " + i29 + " are identical)" };
                    if (vErrors === null) {
                      vErrors = [err553];
                    } else {
                      vErrors.push(err553);
                    }
                    errors++;
                    break outer0;
                  }
                }
              }
            }
          } else {
            const err554 = { instancePath: instancePath + "/sign_in/secret_files", schemaPath: "#/properties/sign_in/properties/secret_files/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            if (vErrors === null) {
              vErrors = [err554];
            } else {
              vErrors.push(err554);
            }
            errors++;
          }
        }
        if (data179.host_setup !== void 0) {
          let data199 = data179.host_setup;
          if (data199 && typeof data199 == "object" && !Array.isArray(data199)) {
            if (data199.owner === void 0) {
              const err555 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/required", keyword: "required", params: { missingProperty: "owner" }, message: "must have required property 'owner'" };
              if (vErrors === null) {
                vErrors = [err555];
              } else {
                vErrors.push(err555);
              }
              errors++;
            }
            if (data199.request === void 0) {
              const err556 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/required", keyword: "required", params: { missingProperty: "request" }, message: "must have required property 'request'" };
              if (vErrors === null) {
                vErrors = [err556];
              } else {
                vErrors.push(err556);
              }
              errors++;
            }
            if (data199.microsoft === void 0) {
              const err557 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/required", keyword: "required", params: { missingProperty: "microsoft" }, message: "must have required property 'microsoft'" };
              if (vErrors === null) {
                vErrors = [err557];
              } else {
                vErrors.push(err557);
              }
              errors++;
            }
            if (data199.google === void 0) {
              const err558 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/required", keyword: "required", params: { missingProperty: "google" }, message: "must have required property 'google'" };
              if (vErrors === null) {
                vErrors = [err558];
              } else {
                vErrors.push(err558);
              }
              errors++;
            }
            if (data199.callbacks === void 0) {
              const err559 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/required", keyword: "required", params: { missingProperty: "callbacks" }, message: "must have required property 'callbacks'" };
              if (vErrors === null) {
                vErrors = [err559];
              } else {
                vErrors.push(err559);
              }
              errors++;
            }
            for (const key57 in data199) {
              const _errs641 = errors;
              if (typeof key57 !== "string") {
                const err560 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key57 };
                if (vErrors === null) {
                  vErrors = [err560];
                } else {
                  vErrors.push(err560);
                }
                errors++;
              }
              const _errs644 = errors;
              const _errs645 = errors;
              if (typeof key57 === "string") {
                if (!pattern4.test(key57)) {
                  const err561 = {};
                  if (vErrors === null) {
                    vErrors = [err561];
                  } else {
                    vErrors.push(err561);
                  }
                  errors++;
                }
              }
              var valid337 = _errs645 === errors;
              if (valid337) {
                const err562 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key57 };
                if (vErrors === null) {
                  vErrors = [err562];
                } else {
                  vErrors.push(err562);
                }
                errors++;
              } else {
                errors = _errs644;
                if (vErrors !== null) {
                  if (_errs644) {
                    vErrors.length = _errs644;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key57 === "string") {
                if (!pattern5.test(key57)) {
                  const err563 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key57 };
                  if (vErrors === null) {
                    vErrors = [err563];
                  } else {
                    vErrors.push(err563);
                  }
                  errors++;
                }
              }
              var valid335 = _errs641 === errors;
              if (!valid335) {
                const err564 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/propertyNames", keyword: "propertyNames", params: { propertyName: key57 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err564];
                } else {
                  vErrors.push(err564);
                }
                errors++;
              }
            }
            for (const key58 in data199) {
              if (!(key58 === "owner" || key58 === "request" || key58 === "microsoft" || key58 === "google" || key58 === "callbacks" || pattern134.test(key58))) {
                if (!validate21(data199[key58], { instancePath: instancePath + "/sign_in/host_setup/" + key58.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data199, parentDataProperty: key58, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data199.owner !== void 0) {
              let data201 = data199.owner;
              if (typeof data201 !== "string") {
                const err565 = { instancePath: instancePath + "/sign_in/host_setup/owner", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err565];
                } else {
                  vErrors.push(err565);
                }
                errors++;
              }
              const _errs653 = errors;
              const _errs654 = errors;
              if (typeof data201 === "string") {
                if (!pattern4.test(data201)) {
                  const err566 = {};
                  if (vErrors === null) {
                    vErrors = [err566];
                  } else {
                    vErrors.push(err566);
                  }
                  errors++;
                }
              }
              var valid342 = _errs654 === errors;
              if (valid342) {
                const err567 = { instancePath: instancePath + "/sign_in/host_setup/owner", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err567];
                } else {
                  vErrors.push(err567);
                }
                errors++;
              } else {
                errors = _errs653;
                if (vErrors !== null) {
                  if (_errs653) {
                    vErrors.length = _errs653;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data201 === "string") {
                if (func2(data201) < 1) {
                  const err568 = { instancePath: instancePath + "/sign_in/host_setup/owner", schemaPath: "#/properties/sign_in/properties/host_setup/properties/owner/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err568];
                  } else {
                    vErrors.push(err568);
                  }
                  errors++;
                }
              } else {
                const err569 = { instancePath: instancePath + "/sign_in/host_setup/owner", schemaPath: "#/properties/sign_in/properties/host_setup/properties/owner/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err569];
                } else {
                  vErrors.push(err569);
                }
                errors++;
              }
            }
            if (data199.request !== void 0) {
              let data202 = data199.request;
              if (typeof data202 !== "string") {
                const err570 = { instancePath: instancePath + "/sign_in/host_setup/request", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err570];
                } else {
                  vErrors.push(err570);
                }
                errors++;
              }
              const _errs660 = errors;
              const _errs661 = errors;
              if (typeof data202 === "string") {
                if (!pattern4.test(data202)) {
                  const err571 = {};
                  if (vErrors === null) {
                    vErrors = [err571];
                  } else {
                    vErrors.push(err571);
                  }
                  errors++;
                }
              }
              var valid345 = _errs661 === errors;
              if (valid345) {
                const err572 = { instancePath: instancePath + "/sign_in/host_setup/request", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err572];
                } else {
                  vErrors.push(err572);
                }
                errors++;
              } else {
                errors = _errs660;
                if (vErrors !== null) {
                  if (_errs660) {
                    vErrors.length = _errs660;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data202 === "string") {
                if (func2(data202) < 1) {
                  const err573 = { instancePath: instancePath + "/sign_in/host_setup/request", schemaPath: "#/properties/sign_in/properties/host_setup/properties/request/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err573];
                  } else {
                    vErrors.push(err573);
                  }
                  errors++;
                }
              } else {
                const err574 = { instancePath: instancePath + "/sign_in/host_setup/request", schemaPath: "#/properties/sign_in/properties/host_setup/properties/request/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err574];
                } else {
                  vErrors.push(err574);
                }
                errors++;
              }
            }
            if (data199.microsoft !== void 0) {
              let data203 = data199.microsoft;
              if (typeof data203 !== "string") {
                const err575 = { instancePath: instancePath + "/sign_in/host_setup/microsoft", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err575];
                } else {
                  vErrors.push(err575);
                }
                errors++;
              }
              const _errs667 = errors;
              const _errs668 = errors;
              if (typeof data203 === "string") {
                if (!pattern4.test(data203)) {
                  const err576 = {};
                  if (vErrors === null) {
                    vErrors = [err576];
                  } else {
                    vErrors.push(err576);
                  }
                  errors++;
                }
              }
              var valid348 = _errs668 === errors;
              if (valid348) {
                const err577 = { instancePath: instancePath + "/sign_in/host_setup/microsoft", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err577];
                } else {
                  vErrors.push(err577);
                }
                errors++;
              } else {
                errors = _errs667;
                if (vErrors !== null) {
                  if (_errs667) {
                    vErrors.length = _errs667;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data203 === "string") {
                if (func2(data203) < 1) {
                  const err578 = { instancePath: instancePath + "/sign_in/host_setup/microsoft", schemaPath: "#/properties/sign_in/properties/host_setup/properties/microsoft/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err578];
                  } else {
                    vErrors.push(err578);
                  }
                  errors++;
                }
              } else {
                const err579 = { instancePath: instancePath + "/sign_in/host_setup/microsoft", schemaPath: "#/properties/sign_in/properties/host_setup/properties/microsoft/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err579];
                } else {
                  vErrors.push(err579);
                }
                errors++;
              }
            }
            if (data199.google !== void 0) {
              let data204 = data199.google;
              if (typeof data204 !== "string") {
                const err580 = { instancePath: instancePath + "/sign_in/host_setup/google", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err580];
                } else {
                  vErrors.push(err580);
                }
                errors++;
              }
              const _errs674 = errors;
              const _errs675 = errors;
              if (typeof data204 === "string") {
                if (!pattern4.test(data204)) {
                  const err581 = {};
                  if (vErrors === null) {
                    vErrors = [err581];
                  } else {
                    vErrors.push(err581);
                  }
                  errors++;
                }
              }
              var valid351 = _errs675 === errors;
              if (valid351) {
                const err582 = { instancePath: instancePath + "/sign_in/host_setup/google", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err582];
                } else {
                  vErrors.push(err582);
                }
                errors++;
              } else {
                errors = _errs674;
                if (vErrors !== null) {
                  if (_errs674) {
                    vErrors.length = _errs674;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data204 === "string") {
                if (func2(data204) < 1) {
                  const err583 = { instancePath: instancePath + "/sign_in/host_setup/google", schemaPath: "#/properties/sign_in/properties/host_setup/properties/google/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err583];
                  } else {
                    vErrors.push(err583);
                  }
                  errors++;
                }
              } else {
                const err584 = { instancePath: instancePath + "/sign_in/host_setup/google", schemaPath: "#/properties/sign_in/properties/host_setup/properties/google/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err584];
                } else {
                  vErrors.push(err584);
                }
                errors++;
              }
            }
            if (data199.callbacks !== void 0) {
              let data205 = data199.callbacks;
              if (data205 && typeof data205 == "object" && !Array.isArray(data205)) {
                if (Object.keys(data205).length < 1) {
                  const err585 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/minProperties", keyword: "minProperties", params: { limit: 1 }, message: "must NOT have fewer than 1 properties" };
                  if (vErrors === null) {
                    vErrors = [err585];
                  } else {
                    vErrors.push(err585);
                  }
                  errors++;
                }
                if (data205.microsoft === void 0) {
                  const err586 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/required", keyword: "required", params: { missingProperty: "microsoft" }, message: "must have required property 'microsoft'" };
                  if (vErrors === null) {
                    vErrors = [err586];
                  } else {
                    vErrors.push(err586);
                  }
                  errors++;
                }
                if (data205.google === void 0) {
                  const err587 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/required", keyword: "required", params: { missingProperty: "google" }, message: "must have required property 'google'" };
                  if (vErrors === null) {
                    vErrors = [err587];
                  } else {
                    vErrors.push(err587);
                  }
                  errors++;
                }
                for (const key59 in data205) {
                  const _errs678 = errors;
                  if (typeof key59 !== "string") {
                    const err588 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key59 };
                    if (vErrors === null) {
                      vErrors = [err588];
                    } else {
                      vErrors.push(err588);
                    }
                    errors++;
                  }
                  const _errs681 = errors;
                  const _errs682 = errors;
                  if (typeof key59 === "string") {
                    if (!pattern4.test(key59)) {
                      const err589 = {};
                      if (vErrors === null) {
                        vErrors = [err589];
                      } else {
                        vErrors.push(err589);
                      }
                      errors++;
                    }
                  }
                  var valid354 = _errs682 === errors;
                  if (valid354) {
                    const err590 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key59 };
                    if (vErrors === null) {
                      vErrors = [err590];
                    } else {
                      vErrors.push(err590);
                    }
                    errors++;
                  } else {
                    errors = _errs681;
                    if (vErrors !== null) {
                      if (_errs681) {
                        vErrors.length = _errs681;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof key59 === "string") {
                    if (!pattern5.test(key59)) {
                      const err591 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key59 };
                      if (vErrors === null) {
                        vErrors = [err591];
                      } else {
                        vErrors.push(err591);
                      }
                      errors++;
                    }
                  }
                  var valid352 = _errs678 === errors;
                  if (!valid352) {
                    const err592 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/propertyNames", keyword: "propertyNames", params: { propertyName: key59 }, message: "property name must be valid" };
                    if (vErrors === null) {
                      vErrors = [err592];
                    } else {
                      vErrors.push(err592);
                    }
                    errors++;
                  }
                }
                for (const key60 in data205) {
                  if (!(key60 === "microsoft" || key60 === "google" || pattern141.test(key60))) {
                    let data206 = data205[key60];
                    if (typeof data206 !== "string") {
                      const err593 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/" + key60.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err593];
                      } else {
                        vErrors.push(err593);
                      }
                      errors++;
                    }
                    const _errs689 = errors;
                    const _errs690 = errors;
                    if (typeof data206 === "string") {
                      if (!pattern4.test(data206)) {
                        const err594 = {};
                        if (vErrors === null) {
                          vErrors = [err594];
                        } else {
                          vErrors.push(err594);
                        }
                        errors++;
                      }
                    }
                    var valid358 = _errs690 === errors;
                    if (valid358) {
                      const err595 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/" + key60.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                      if (vErrors === null) {
                        vErrors = [err595];
                      } else {
                        vErrors.push(err595);
                      }
                      errors++;
                    } else {
                      errors = _errs689;
                      if (vErrors !== null) {
                        if (_errs689) {
                          vErrors.length = _errs689;
                        } else {
                          vErrors = null;
                        }
                      }
                    }
                    if (typeof data206 === "string") {
                      if (!pattern50.test(data206)) {
                        const err596 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/" + key60.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/additionalProperties/pattern", keyword: "pattern", params: { pattern: "^/[^\\s?#]*$" }, message: 'must match pattern "^/[^\\s?#]*$"' };
                        if (vErrors === null) {
                          vErrors = [err596];
                        } else {
                          vErrors.push(err596);
                        }
                        errors++;
                      }
                    } else {
                      const err597 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/" + key60.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/additionalProperties/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err597];
                      } else {
                        vErrors.push(err597);
                      }
                      errors++;
                    }
                  }
                }
                if (data205.microsoft !== void 0) {
                  let data207 = data205.microsoft;
                  if (typeof data207 !== "string") {
                    const err598 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/microsoft", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err598];
                    } else {
                      vErrors.push(err598);
                    }
                    errors++;
                  }
                  const _errs696 = errors;
                  const _errs697 = errors;
                  if (typeof data207 === "string") {
                    if (!pattern4.test(data207)) {
                      const err599 = {};
                      if (vErrors === null) {
                        vErrors = [err599];
                      } else {
                        vErrors.push(err599);
                      }
                      errors++;
                    }
                  }
                  var valid362 = _errs697 === errors;
                  if (valid362) {
                    const err600 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/microsoft", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err600];
                    } else {
                      vErrors.push(err600);
                    }
                    errors++;
                  } else {
                    errors = _errs696;
                    if (vErrors !== null) {
                      if (_errs696) {
                        vErrors.length = _errs696;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data207 === "string") {
                    if (!pattern50.test(data207)) {
                      const err601 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/microsoft", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/properties/microsoft/pattern", keyword: "pattern", params: { pattern: "^/[^\\s?#]*$" }, message: 'must match pattern "^/[^\\s?#]*$"' };
                      if (vErrors === null) {
                        vErrors = [err601];
                      } else {
                        vErrors.push(err601);
                      }
                      errors++;
                    }
                  } else {
                    const err602 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/microsoft", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/properties/microsoft/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err602];
                    } else {
                      vErrors.push(err602);
                    }
                    errors++;
                  }
                }
                if (data205.google !== void 0) {
                  let data208 = data205.google;
                  if (typeof data208 !== "string") {
                    const err603 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/google", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err603];
                    } else {
                      vErrors.push(err603);
                    }
                    errors++;
                  }
                  const _errs703 = errors;
                  const _errs704 = errors;
                  if (typeof data208 === "string") {
                    if (!pattern4.test(data208)) {
                      const err604 = {};
                      if (vErrors === null) {
                        vErrors = [err604];
                      } else {
                        vErrors.push(err604);
                      }
                      errors++;
                    }
                  }
                  var valid365 = _errs704 === errors;
                  if (valid365) {
                    const err605 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/google", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err605];
                    } else {
                      vErrors.push(err605);
                    }
                    errors++;
                  } else {
                    errors = _errs703;
                    if (vErrors !== null) {
                      if (_errs703) {
                        vErrors.length = _errs703;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (typeof data208 === "string") {
                    if (!pattern50.test(data208)) {
                      const err606 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/google", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/properties/google/pattern", keyword: "pattern", params: { pattern: "^/[^\\s?#]*$" }, message: 'must match pattern "^/[^\\s?#]*$"' };
                      if (vErrors === null) {
                        vErrors = [err606];
                      } else {
                        vErrors.push(err606);
                      }
                      errors++;
                    }
                  } else {
                    const err607 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/google", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/properties/google/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err607];
                    } else {
                      vErrors.push(err607);
                    }
                    errors++;
                  }
                }
                for (const key61 in data205) {
                  if (pattern141.test(key61)) {
                    const err608 = { instancePath: instancePath + "/sign_in/host_setup/callbacks/" + key61.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/patternProperties/%5E(%3F!(%3F%3Amicrosoft%7Cgoogle)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                    if (vErrors === null) {
                      vErrors = [err608];
                    } else {
                      vErrors.push(err608);
                    }
                    errors++;
                  }
                }
              } else {
                const err609 = { instancePath: instancePath + "/sign_in/host_setup/callbacks", schemaPath: "#/properties/sign_in/properties/host_setup/properties/callbacks/type", keyword: "type", params: { type: "object" }, message: "must be object" };
                if (vErrors === null) {
                  vErrors = [err609];
                } else {
                  vErrors.push(err609);
                }
                errors++;
              }
            }
            for (const key62 in data199) {
              if (pattern134.test(key62)) {
                const err610 = { instancePath: instancePath + "/sign_in/host_setup/" + key62.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/host_setup/patternProperties/%5E(%3F!(%3F%3Aowner%7Crequest%7Cmicrosoft%7Cgoogle%7Ccallbacks)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err610];
                } else {
                  vErrors.push(err610);
                }
                errors++;
              }
            }
          } else {
            const err611 = { instancePath: instancePath + "/sign_in/host_setup", schemaPath: "#/properties/sign_in/properties/host_setup/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err611];
            } else {
              vErrors.push(err611);
            }
            errors++;
          }
        }
        if (data179.email_link !== void 0) {
          let data211 = data179.email_link;
          if (data211 && typeof data211 == "object" && !Array.isArray(data211)) {
            if (data211.verification_path === void 0) {
              const err612 = { instancePath: instancePath + "/sign_in/email_link", schemaPath: "#/properties/sign_in/properties/email_link/required", keyword: "required", params: { missingProperty: "verification_path" }, message: "must have required property 'verification_path'" };
              if (vErrors === null) {
                vErrors = [err612];
              } else {
                vErrors.push(err612);
              }
              errors++;
            }
            if (data211.requires === void 0) {
              const err613 = { instancePath: instancePath + "/sign_in/email_link", schemaPath: "#/properties/sign_in/properties/email_link/required", keyword: "required", params: { missingProperty: "requires" }, message: "must have required property 'requires'" };
              if (vErrors === null) {
                vErrors = [err613];
              } else {
                vErrors.push(err613);
              }
              errors++;
            }
            for (const key63 in data211) {
              const _errs707 = errors;
              if (typeof key63 !== "string") {
                const err614 = { instancePath: instancePath + "/sign_in/email_link", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key63 };
                if (vErrors === null) {
                  vErrors = [err614];
                } else {
                  vErrors.push(err614);
                }
                errors++;
              }
              const _errs710 = errors;
              const _errs711 = errors;
              if (typeof key63 === "string") {
                if (!pattern4.test(key63)) {
                  const err615 = {};
                  if (vErrors === null) {
                    vErrors = [err615];
                  } else {
                    vErrors.push(err615);
                  }
                  errors++;
                }
              }
              var valid370 = _errs711 === errors;
              if (valid370) {
                const err616 = { instancePath: instancePath + "/sign_in/email_link", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key63 };
                if (vErrors === null) {
                  vErrors = [err616];
                } else {
                  vErrors.push(err616);
                }
                errors++;
              } else {
                errors = _errs710;
                if (vErrors !== null) {
                  if (_errs710) {
                    vErrors.length = _errs710;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof key63 === "string") {
                if (!pattern5.test(key63)) {
                  const err617 = { instancePath: instancePath + "/sign_in/email_link", schemaPath: "#/properties/sign_in/properties/email_link/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key63 };
                  if (vErrors === null) {
                    vErrors = [err617];
                  } else {
                    vErrors.push(err617);
                  }
                  errors++;
                }
              }
              var valid368 = _errs707 === errors;
              if (!valid368) {
                const err618 = { instancePath: instancePath + "/sign_in/email_link", schemaPath: "#/properties/sign_in/properties/email_link/propertyNames", keyword: "propertyNames", params: { propertyName: key63 }, message: "property name must be valid" };
                if (vErrors === null) {
                  vErrors = [err618];
                } else {
                  vErrors.push(err618);
                }
                errors++;
              }
            }
            for (const key64 in data211) {
              if (!(key64 === "verification_path" || key64 === "requires" || pattern152.test(key64))) {
                if (!validate21(data211[key64], { instancePath: instancePath + "/sign_in/email_link/" + key64.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data211, parentDataProperty: key64, rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
                  errors = vErrors.length;
                }
              }
            }
            if (data211.verification_path !== void 0) {
              let data213 = data211.verification_path;
              if (typeof data213 !== "string") {
                const err619 = { instancePath: instancePath + "/sign_in/email_link/verification_path", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err619];
                } else {
                  vErrors.push(err619);
                }
                errors++;
              }
              const _errs719 = errors;
              const _errs720 = errors;
              if (typeof data213 === "string") {
                if (!pattern4.test(data213)) {
                  const err620 = {};
                  if (vErrors === null) {
                    vErrors = [err620];
                  } else {
                    vErrors.push(err620);
                  }
                  errors++;
                }
              }
              var valid375 = _errs720 === errors;
              if (valid375) {
                const err621 = { instancePath: instancePath + "/sign_in/email_link/verification_path", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err621];
                } else {
                  vErrors.push(err621);
                }
                errors++;
              } else {
                errors = _errs719;
                if (vErrors !== null) {
                  if (_errs719) {
                    vErrors.length = _errs719;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data213 === "string") {
                if (!pattern50.test(data213)) {
                  const err622 = { instancePath: instancePath + "/sign_in/email_link/verification_path", schemaPath: "#/properties/sign_in/properties/email_link/properties/verification_path/pattern", keyword: "pattern", params: { pattern: "^/[^\\s?#]*$" }, message: 'must match pattern "^/[^\\s?#]*$"' };
                  if (vErrors === null) {
                    vErrors = [err622];
                  } else {
                    vErrors.push(err622);
                  }
                  errors++;
                }
              } else {
                const err623 = { instancePath: instancePath + "/sign_in/email_link/verification_path", schemaPath: "#/properties/sign_in/properties/email_link/properties/verification_path/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err623];
                } else {
                  vErrors.push(err623);
                }
                errors++;
              }
            }
            if (data211.requires !== void 0) {
              let data214 = data211.requires;
              if (typeof data214 !== "string") {
                const err624 = { instancePath: instancePath + "/sign_in/email_link/requires", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err624];
                } else {
                  vErrors.push(err624);
                }
                errors++;
              }
              const _errs726 = errors;
              const _errs727 = errors;
              if (typeof data214 === "string") {
                if (!pattern4.test(data214)) {
                  const err625 = {};
                  if (vErrors === null) {
                    vErrors = [err625];
                  } else {
                    vErrors.push(err625);
                  }
                  errors++;
                }
              }
              var valid378 = _errs727 === errors;
              if (valid378) {
                const err626 = { instancePath: instancePath + "/sign_in/email_link/requires", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err626];
                } else {
                  vErrors.push(err626);
                }
                errors++;
              } else {
                errors = _errs726;
                if (vErrors !== null) {
                  if (_errs726) {
                    vErrors.length = _errs726;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (typeof data214 === "string") {
                if (func2(data214) < 1) {
                  const err627 = { instancePath: instancePath + "/sign_in/email_link/requires", schemaPath: "#/properties/sign_in/properties/email_link/properties/requires/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
                  if (vErrors === null) {
                    vErrors = [err627];
                  } else {
                    vErrors.push(err627);
                  }
                  errors++;
                }
              } else {
                const err628 = { instancePath: instancePath + "/sign_in/email_link/requires", schemaPath: "#/properties/sign_in/properties/email_link/properties/requires/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err628];
                } else {
                  vErrors.push(err628);
                }
                errors++;
              }
            }
            for (const key65 in data211) {
              if (pattern152.test(key65)) {
                const err629 = { instancePath: instancePath + "/sign_in/email_link/" + key65.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/properties/email_link/patternProperties/%5E(%3F!(%3F%3Averification_path%7Crequires)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
                if (vErrors === null) {
                  vErrors = [err629];
                } else {
                  vErrors.push(err629);
                }
                errors++;
              }
            }
          } else {
            const err630 = { instancePath: instancePath + "/sign_in/email_link", schemaPath: "#/properties/sign_in/properties/email_link/type", keyword: "type", params: { type: "object" }, message: "must be object" };
            if (vErrors === null) {
              vErrors = [err630];
            } else {
              vErrors.push(err630);
            }
            errors++;
          }
        }
        for (const key66 in data179) {
          if (pattern112.test(key66)) {
            const err631 = { instancePath: instancePath + "/sign_in/" + key66.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/sign_in/patternProperties/%5E(%3F!(%3F%3Astaff%7Coutsiders%7Cstaff_provider%7Cpublic_origin_env%7Cconfiguration%7Csecret_files%7Chost_setup%7Cemail_link)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err631];
            } else {
              vErrors.push(err631);
            }
            errors++;
          }
        }
      } else {
        const err632 = { instancePath: instancePath + "/sign_in", schemaPath: "#/properties/sign_in/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err632];
        } else {
          vErrors.push(err632);
        }
        errors++;
      }
    }
    if (data.ai !== void 0) {
      let data217 = data.ai;
      const _errs731 = errors;
      let valid382 = true;
      const _errs732 = errors;
      if (data217 && typeof data217 == "object" && !Array.isArray(data217)) {
        let missing20;
        if (data217.needed === void 0 && (missing20 = "needed")) {
          const err633 = {};
          if (vErrors === null) {
            vErrors = [err633];
          } else {
            vErrors.push(err633);
          }
          errors++;
        } else {
          if (data217.needed !== void 0) {
            if (true !== data217.needed) {
              const err634 = {};
              if (vErrors === null) {
                vErrors = [err634];
              } else {
                vErrors.push(err634);
              }
              errors++;
            }
          }
        }
      }
      var _valid13 = _errs732 === errors;
      errors = _errs731;
      if (vErrors !== null) {
        if (_errs731) {
          vErrors.length = _errs731;
        } else {
          vErrors = null;
        }
      }
      if (_valid13) {
        const _errs734 = errors;
        if (data217 && typeof data217 == "object" && !Array.isArray(data217)) {
          if (data217.capabilities === void 0) {
            const err635 = { instancePath: instancePath + "/ai", schemaPath: "#/properties/ai/allOf/0/then/required", keyword: "required", params: { missingProperty: "capabilities" }, message: "must have required property 'capabilities'" };
            if (vErrors === null) {
              vErrors = [err635];
            } else {
              vErrors.push(err635);
            }
            errors++;
          }
          if (data217.residency === void 0) {
            const err636 = { instancePath: instancePath + "/ai", schemaPath: "#/properties/ai/allOf/0/then/required", keyword: "required", params: { missingProperty: "residency" }, message: "must have required property 'residency'" };
            if (vErrors === null) {
              vErrors = [err636];
            } else {
              vErrors.push(err636);
            }
            errors++;
          }
        }
        var _valid13 = _errs734 === errors;
        valid382 = _valid13;
      }
      if (!valid382) {
        const err637 = { instancePath: instancePath + "/ai", schemaPath: "#/properties/ai/allOf/0/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
        if (vErrors === null) {
          vErrors = [err637];
        } else {
          vErrors.push(err637);
        }
        errors++;
      }
      if (data217 && typeof data217 == "object" && !Array.isArray(data217)) {
        if (data217.needed === void 0) {
          const err638 = { instancePath: instancePath + "/ai", schemaPath: "#/properties/ai/required", keyword: "required", params: { missingProperty: "needed" }, message: "must have required property 'needed'" };
          if (vErrors === null) {
            vErrors = [err638];
          } else {
            vErrors.push(err638);
          }
          errors++;
        }
        for (const key67 in data217) {
          const _errs735 = errors;
          if (typeof key67 !== "string") {
            const err639 = { instancePath: instancePath + "/ai", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key67 };
            if (vErrors === null) {
              vErrors = [err639];
            } else {
              vErrors.push(err639);
            }
            errors++;
          }
          const _errs738 = errors;
          const _errs739 = errors;
          if (typeof key67 === "string") {
            if (!pattern4.test(key67)) {
              const err640 = {};
              if (vErrors === null) {
                vErrors = [err640];
              } else {
                vErrors.push(err640);
              }
              errors++;
            }
          }
          var valid386 = _errs739 === errors;
          if (valid386) {
            const err641 = { instancePath: instancePath + "/ai", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key67 };
            if (vErrors === null) {
              vErrors = [err641];
            } else {
              vErrors.push(err641);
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
          if (typeof key67 === "string") {
            if (!pattern5.test(key67)) {
              const err642 = { instancePath: instancePath + "/ai", schemaPath: "#/properties/ai/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key67 };
              if (vErrors === null) {
                vErrors = [err642];
              } else {
                vErrors.push(err642);
              }
              errors++;
            }
          }
          var valid384 = _errs735 === errors;
          if (!valid384) {
            const err643 = { instancePath: instancePath + "/ai", schemaPath: "#/properties/ai/propertyNames", keyword: "propertyNames", params: { propertyName: key67 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err643];
            } else {
              vErrors.push(err643);
            }
            errors++;
          }
        }
        for (const key68 in data217) {
          if (!(key68 === "needed" || key68 === "capabilities" || key68 === "residency" || pattern160.test(key68))) {
            if (!validate21(data217[key68], { instancePath: instancePath + "/ai/" + key68.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data217, parentDataProperty: key68, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data217.needed !== void 0) {
          if (typeof data217.needed !== "boolean") {
            const err644 = { instancePath: instancePath + "/ai/needed", schemaPath: "#/properties/ai/properties/needed/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
            if (vErrors === null) {
              vErrors = [err644];
            } else {
              vErrors.push(err644);
            }
            errors++;
          }
        }
        if (data217.capabilities !== void 0) {
          let data221 = data217.capabilities;
          if (Array.isArray(data221)) {
            if (data221.length < 1) {
              const err645 = { instancePath: instancePath + "/ai/capabilities", schemaPath: "#/properties/ai/properties/capabilities/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" };
              if (vErrors === null) {
                vErrors = [err645];
              } else {
                vErrors.push(err645);
              }
              errors++;
            }
            const len26 = data221.length;
            for (let i30 = 0; i30 < len26; i30++) {
              let data222 = data221[i30];
              if (typeof data222 !== "string") {
                const err646 = { instancePath: instancePath + "/ai/capabilities/" + i30, schemaPath: "#/properties/ai/properties/capabilities/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err646];
                } else {
                  vErrors.push(err646);
                }
                errors++;
              }
              if (!(data222 === "text" || data222 === "vision" || data222 === "pdf")) {
                const err647 = { instancePath: instancePath + "/ai/capabilities/" + i30, schemaPath: "#/properties/ai/properties/capabilities/items/enum", keyword: "enum", params: { allowedValues: schema31.properties.ai.properties.capabilities.items.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err647];
                } else {
                  vErrors.push(err647);
                }
                errors++;
              }
              if (typeof data222 !== "string") {
                const err648 = { instancePath: instancePath + "/ai/capabilities/" + i30, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err648];
                } else {
                  vErrors.push(err648);
                }
                errors++;
              }
              const _errs751 = errors;
              const _errs752 = errors;
              if (typeof data222 === "string") {
                if (!pattern4.test(data222)) {
                  const err649 = {};
                  if (vErrors === null) {
                    vErrors = [err649];
                  } else {
                    vErrors.push(err649);
                  }
                  errors++;
                }
              }
              var valid393 = _errs752 === errors;
              if (valid393) {
                const err650 = { instancePath: instancePath + "/ai/capabilities/" + i30, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err650];
                } else {
                  vErrors.push(err650);
                }
                errors++;
              } else {
                errors = _errs751;
                if (vErrors !== null) {
                  if (_errs751) {
                    vErrors.length = _errs751;
                  } else {
                    vErrors = null;
                  }
                }
              }
            }
            let i31 = data221.length;
            let j4;
            if (i31 > 1) {
              const indices3 = {};
              for (; i31--; ) {
                let item3 = data221[i31];
                if (typeof item3 !== "string") {
                  continue;
                }
                if (typeof indices3[item3] == "number") {
                  j4 = indices3[item3];
                  const err651 = { instancePath: instancePath + "/ai/capabilities", schemaPath: "#/properties/ai/properties/capabilities/uniqueItems", keyword: "uniqueItems", params: { i: i31, j: j4 }, message: "must NOT have duplicate items (items ## " + j4 + " and " + i31 + " are identical)" };
                  if (vErrors === null) {
                    vErrors = [err651];
                  } else {
                    vErrors.push(err651);
                  }
                  errors++;
                  break;
                }
                indices3[item3] = i31;
              }
            }
          } else {
            const err652 = { instancePath: instancePath + "/ai/capabilities", schemaPath: "#/properties/ai/properties/capabilities/type", keyword: "type", params: { type: "array" }, message: "must be array" };
            if (vErrors === null) {
              vErrors = [err652];
            } else {
              vErrors.push(err652);
            }
            errors++;
          }
        }
        if (data217.residency !== void 0) {
          let data223 = data217.residency;
          if (typeof data223 !== "string") {
            const err653 = { instancePath: instancePath + "/ai/residency", schemaPath: "#/properties/ai/properties/residency/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err653];
            } else {
              vErrors.push(err653);
            }
            errors++;
          }
          if (!(data223 === "uk" || data223 === "eu" || data223 === "any")) {
            const err654 = { instancePath: instancePath + "/ai/residency", schemaPath: "#/properties/ai/properties/residency/enum", keyword: "enum", params: { allowedValues: schema31.properties.ai.properties.residency.enum }, message: "must be equal to one of the allowed values" };
            if (vErrors === null) {
              vErrors = [err654];
            } else {
              vErrors.push(err654);
            }
            errors++;
          }
          if (typeof data223 !== "string") {
            const err655 = { instancePath: instancePath + "/ai/residency", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err655];
            } else {
              vErrors.push(err655);
            }
            errors++;
          }
          const _errs758 = errors;
          const _errs759 = errors;
          if (typeof data223 === "string") {
            if (!pattern4.test(data223)) {
              const err656 = {};
              if (vErrors === null) {
                vErrors = [err656];
              } else {
                vErrors.push(err656);
              }
              errors++;
            }
          }
          var valid397 = _errs759 === errors;
          if (valid397) {
            const err657 = { instancePath: instancePath + "/ai/residency", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err657];
            } else {
              vErrors.push(err657);
            }
            errors++;
          } else {
            errors = _errs758;
            if (vErrors !== null) {
              if (_errs758) {
                vErrors.length = _errs758;
              } else {
                vErrors = null;
              }
            }
          }
        }
        for (const key69 in data217) {
          if (pattern160.test(key69)) {
            const err658 = { instancePath: instancePath + "/ai/" + key69.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/ai/patternProperties/%5E(%3F!(%3F%3Aneeded%7Ccapabilities%7Cresidency)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err658];
            } else {
              vErrors.push(err658);
            }
            errors++;
          }
        }
      } else {
        const err659 = { instancePath: instancePath + "/ai", schemaPath: "#/properties/ai/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err659];
        } else {
          vErrors.push(err659);
        }
        errors++;
      }
    }
    if (data.access !== void 0) {
      let data225 = data.access;
      if (typeof data225 !== "string") {
        const err660 = { instancePath: instancePath + "/access", schemaPath: "#/properties/access/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        if (vErrors === null) {
          vErrors = [err660];
        } else {
          vErrors.push(err660);
        }
        errors++;
      }
      if (!(data225 === "private" || data225 === "invitation" || data225 === "public")) {
        const err661 = { instancePath: instancePath + "/access", schemaPath: "#/properties/access/enum", keyword: "enum", params: { allowedValues: schema31.properties.access.enum }, message: "must be equal to one of the allowed values" };
        if (vErrors === null) {
          vErrors = [err661];
        } else {
          vErrors.push(err661);
        }
        errors++;
      }
      if (typeof data225 !== "string") {
        const err662 = { instancePath: instancePath + "/access", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        if (vErrors === null) {
          vErrors = [err662];
        } else {
          vErrors.push(err662);
        }
        errors++;
      }
      const _errs765 = errors;
      const _errs766 = errors;
      if (typeof data225 === "string") {
        if (!pattern4.test(data225)) {
          const err663 = {};
          if (vErrors === null) {
            vErrors = [err663];
          } else {
            vErrors.push(err663);
          }
          errors++;
        }
      }
      var valid401 = _errs766 === errors;
      if (valid401) {
        const err664 = { instancePath: instancePath + "/access", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
        if (vErrors === null) {
          vErrors = [err664];
        } else {
          vErrors.push(err664);
        }
        errors++;
      } else {
        errors = _errs765;
        if (vErrors !== null) {
          if (_errs765) {
            vErrors.length = _errs765;
          } else {
            vErrors = null;
          }
        }
      }
    }
    if (data.residency !== void 0) {
      let data226 = data.residency;
      if (typeof data226 !== "string") {
        const err665 = { instancePath: instancePath + "/residency", schemaPath: "#/properties/residency/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        if (vErrors === null) {
          vErrors = [err665];
        } else {
          vErrors.push(err665);
        }
        errors++;
      }
      if (!(data226 === "uk" || data226 === "eu" || data226 === "any")) {
        const err666 = { instancePath: instancePath + "/residency", schemaPath: "#/properties/residency/enum", keyword: "enum", params: { allowedValues: schema31.properties.residency.enum }, message: "must be equal to one of the allowed values" };
        if (vErrors === null) {
          vErrors = [err666];
        } else {
          vErrors.push(err666);
        }
        errors++;
      }
      if (typeof data226 !== "string") {
        const err667 = { instancePath: instancePath + "/residency", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
        if (vErrors === null) {
          vErrors = [err667];
        } else {
          vErrors.push(err667);
        }
        errors++;
      }
      const _errs772 = errors;
      const _errs773 = errors;
      if (typeof data226 === "string") {
        if (!pattern4.test(data226)) {
          const err668 = {};
          if (vErrors === null) {
            vErrors = [err668];
          } else {
            vErrors.push(err668);
          }
          errors++;
        }
      }
      var valid404 = _errs773 === errors;
      if (valid404) {
        const err669 = { instancePath: instancePath + "/residency", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
        if (vErrors === null) {
          vErrors = [err669];
        } else {
          vErrors.push(err669);
        }
        errors++;
      } else {
        errors = _errs772;
        if (vErrors !== null) {
          if (_errs772) {
            vErrors.length = _errs772;
          } else {
            vErrors = null;
          }
        }
      }
    }
    if (data.data_risk !== void 0) {
      let data227 = data.data_risk;
      if (Array.isArray(data227)) {
        const len27 = data227.length;
        for (let i32 = 0; i32 < len27; i32++) {
          let data228 = data227[i32];
          if (typeof data228 !== "string") {
            const err670 = { instancePath: instancePath + "/data_risk/" + i32, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err670];
            } else {
              vErrors.push(err670);
            }
            errors++;
          }
          const _errs781 = errors;
          const _errs782 = errors;
          if (typeof data228 === "string") {
            if (!pattern4.test(data228)) {
              const err671 = {};
              if (vErrors === null) {
                vErrors = [err671];
              } else {
                vErrors.push(err671);
              }
              errors++;
            }
          }
          var valid409 = _errs782 === errors;
          if (valid409) {
            const err672 = { instancePath: instancePath + "/data_risk/" + i32, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
            if (vErrors === null) {
              vErrors = [err672];
            } else {
              vErrors.push(err672);
            }
            errors++;
          } else {
            errors = _errs781;
            if (vErrors !== null) {
              if (_errs781) {
                vErrors.length = _errs781;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof data228 === "string") {
            if (func2(data228) < 1) {
              const err673 = { instancePath: instancePath + "/data_risk/" + i32, schemaPath: "#/properties/data_risk/items/minLength", keyword: "minLength", params: { limit: 1 }, message: "must NOT have fewer than 1 characters" };
              if (vErrors === null) {
                vErrors = [err673];
              } else {
                vErrors.push(err673);
              }
              errors++;
            }
          } else {
            const err674 = { instancePath: instancePath + "/data_risk/" + i32, schemaPath: "#/properties/data_risk/items/type", keyword: "type", params: { type: "string" }, message: "must be string" };
            if (vErrors === null) {
              vErrors = [err674];
            } else {
              vErrors.push(err674);
            }
            errors++;
          }
        }
        let i33 = data227.length;
        let j5;
        if (i33 > 1) {
          const indices4 = {};
          for (; i33--; ) {
            let item4 = data227[i33];
            if (typeof item4 !== "string") {
              continue;
            }
            if (typeof indices4[item4] == "number") {
              j5 = indices4[item4];
              const err675 = { instancePath: instancePath + "/data_risk", schemaPath: "#/properties/data_risk/uniqueItems", keyword: "uniqueItems", params: { i: i33, j: j5 }, message: "must NOT have duplicate items (items ## " + j5 + " and " + i33 + " are identical)" };
              if (vErrors === null) {
                vErrors = [err675];
              } else {
                vErrors.push(err675);
              }
              errors++;
              break;
            }
            indices4[item4] = i33;
          }
        }
      } else {
        const err676 = { instancePath: instancePath + "/data_risk", schemaPath: "#/properties/data_risk/type", keyword: "type", params: { type: "array" }, message: "must be array" };
        if (vErrors === null) {
          vErrors = [err676];
        } else {
          vErrors.push(err676);
        }
        errors++;
      }
    }
    if (data.recovery !== void 0) {
      let data229 = data.recovery;
      if (data229 && typeof data229 == "object" && !Array.isArray(data229)) {
        if (data229.max_data_loss_hours === void 0) {
          const err677 = { instancePath: instancePath + "/recovery", schemaPath: "#/properties/recovery/required", keyword: "required", params: { missingProperty: "max_data_loss_hours" }, message: "must have required property 'max_data_loss_hours'" };
          if (vErrors === null) {
            vErrors = [err677];
          } else {
            vErrors.push(err677);
          }
          errors++;
        }
        if (data229.max_restore_hours === void 0) {
          const err678 = { instancePath: instancePath + "/recovery", schemaPath: "#/properties/recovery/required", keyword: "required", params: { missingProperty: "max_restore_hours" }, message: "must have required property 'max_restore_hours'" };
          if (vErrors === null) {
            vErrors = [err678];
          } else {
            vErrors.push(err678);
          }
          errors++;
        }
        for (const key70 in data229) {
          const _errs785 = errors;
          if (typeof key70 !== "string") {
            const err679 = { instancePath: instancePath + "/recovery", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key70 };
            if (vErrors === null) {
              vErrors = [err679];
            } else {
              vErrors.push(err679);
            }
            errors++;
          }
          const _errs788 = errors;
          const _errs789 = errors;
          if (typeof key70 === "string") {
            if (!pattern4.test(key70)) {
              const err680 = {};
              if (vErrors === null) {
                vErrors = [err680];
              } else {
                vErrors.push(err680);
              }
              errors++;
            }
          }
          var valid413 = _errs789 === errors;
          if (valid413) {
            const err681 = { instancePath: instancePath + "/recovery", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key70 };
            if (vErrors === null) {
              vErrors = [err681];
            } else {
              vErrors.push(err681);
            }
            errors++;
          } else {
            errors = _errs788;
            if (vErrors !== null) {
              if (_errs788) {
                vErrors.length = _errs788;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key70 === "string") {
            if (!pattern5.test(key70)) {
              const err682 = { instancePath: instancePath + "/recovery", schemaPath: "#/properties/recovery/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key70 };
              if (vErrors === null) {
                vErrors = [err682];
              } else {
                vErrors.push(err682);
              }
              errors++;
            }
          }
          var valid411 = _errs785 === errors;
          if (!valid411) {
            const err683 = { instancePath: instancePath + "/recovery", schemaPath: "#/properties/recovery/propertyNames", keyword: "propertyNames", params: { propertyName: key70 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err683];
            } else {
              vErrors.push(err683);
            }
            errors++;
          }
        }
        for (const key71 in data229) {
          if (!(key71 === "max_data_loss_hours" || key71 === "max_restore_hours" || pattern169.test(key71))) {
            if (!validate21(data229[key71], { instancePath: instancePath + "/recovery/" + key71.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data229, parentDataProperty: key71, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data229.max_data_loss_hours !== void 0) {
          let data231 = data229.max_data_loss_hours;
          if (typeof data231 == "number" && isFinite(data231)) {
            if (data231 < 0 || isNaN(data231)) {
              const err684 = { instancePath: instancePath + "/recovery/max_data_loss_hours", schemaPath: "#/properties/recovery/properties/max_data_loss_hours/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" };
              if (vErrors === null) {
                vErrors = [err684];
              } else {
                vErrors.push(err684);
              }
              errors++;
            }
          } else {
            const err685 = { instancePath: instancePath + "/recovery/max_data_loss_hours", schemaPath: "#/properties/recovery/properties/max_data_loss_hours/type", keyword: "type", params: { type: "number" }, message: "must be number" };
            if (vErrors === null) {
              vErrors = [err685];
            } else {
              vErrors.push(err685);
            }
            errors++;
          }
        }
        if (data229.max_restore_hours !== void 0) {
          let data232 = data229.max_restore_hours;
          if (typeof data232 == "number" && isFinite(data232)) {
            if (data232 <= 0 || isNaN(data232)) {
              const err686 = { instancePath: instancePath + "/recovery/max_restore_hours", schemaPath: "#/properties/recovery/properties/max_restore_hours/exclusiveMinimum", keyword: "exclusiveMinimum", params: { comparison: ">", limit: 0 }, message: "must be > 0" };
              if (vErrors === null) {
                vErrors = [err686];
              } else {
                vErrors.push(err686);
              }
              errors++;
            }
          } else {
            const err687 = { instancePath: instancePath + "/recovery/max_restore_hours", schemaPath: "#/properties/recovery/properties/max_restore_hours/type", keyword: "type", params: { type: "number" }, message: "must be number" };
            if (vErrors === null) {
              vErrors = [err687];
            } else {
              vErrors.push(err687);
            }
            errors++;
          }
        }
        for (const key72 in data229) {
          if (pattern169.test(key72)) {
            const err688 = { instancePath: instancePath + "/recovery/" + key72.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/recovery/patternProperties/%5E(%3F!(%3F%3Amax_data_loss_hours%7Cmax_restore_hours)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err688];
            } else {
              vErrors.push(err688);
            }
            errors++;
          }
        }
      } else {
        const err689 = { instancePath: instancePath + "/recovery", schemaPath: "#/properties/recovery/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err689];
        } else {
          vErrors.push(err689);
        }
        errors++;
      }
    }
    if (data.limits !== void 0) {
      let data234 = data.limits;
      if (data234 && typeof data234 == "object" && !Array.isArray(data234)) {
        if (data234.longest_request_seconds === void 0) {
          const err690 = { instancePath: instancePath + "/limits", schemaPath: "#/properties/limits/required", keyword: "required", params: { missingProperty: "longest_request_seconds" }, message: "must have required property 'longest_request_seconds'" };
          if (vErrors === null) {
            vErrors = [err690];
          } else {
            vErrors.push(err690);
          }
          errors++;
        }
        if (data234.memory_mb === void 0) {
          const err691 = { instancePath: instancePath + "/limits", schemaPath: "#/properties/limits/required", keyword: "required", params: { missingProperty: "memory_mb" }, message: "must have required property 'memory_mb'" };
          if (vErrors === null) {
            vErrors = [err691];
          } else {
            vErrors.push(err691);
          }
          errors++;
        }
        if (data234.outbound_internet === void 0) {
          const err692 = { instancePath: instancePath + "/limits", schemaPath: "#/properties/limits/required", keyword: "required", params: { missingProperty: "outbound_internet" }, message: "must have required property 'outbound_internet'" };
          if (vErrors === null) {
            vErrors = [err692];
          } else {
            vErrors.push(err692);
          }
          errors++;
        }
        for (const key73 in data234) {
          const _errs798 = errors;
          if (typeof key73 !== "string") {
            const err693 = { instancePath: instancePath + "/limits", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key73 };
            if (vErrors === null) {
              vErrors = [err693];
            } else {
              vErrors.push(err693);
            }
            errors++;
          }
          const _errs801 = errors;
          const _errs802 = errors;
          if (typeof key73 === "string") {
            if (!pattern4.test(key73)) {
              const err694 = {};
              if (vErrors === null) {
                vErrors = [err694];
              } else {
                vErrors.push(err694);
              }
              errors++;
            }
          }
          var valid419 = _errs802 === errors;
          if (valid419) {
            const err695 = { instancePath: instancePath + "/limits", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key73 };
            if (vErrors === null) {
              vErrors = [err695];
            } else {
              vErrors.push(err695);
            }
            errors++;
          } else {
            errors = _errs801;
            if (vErrors !== null) {
              if (_errs801) {
                vErrors.length = _errs801;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key73 === "string") {
            if (!pattern5.test(key73)) {
              const err696 = { instancePath: instancePath + "/limits", schemaPath: "#/properties/limits/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key73 };
              if (vErrors === null) {
                vErrors = [err696];
              } else {
                vErrors.push(err696);
              }
              errors++;
            }
          }
          var valid417 = _errs798 === errors;
          if (!valid417) {
            const err697 = { instancePath: instancePath + "/limits", schemaPath: "#/properties/limits/propertyNames", keyword: "propertyNames", params: { propertyName: key73 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err697];
            } else {
              vErrors.push(err697);
            }
            errors++;
          }
        }
        for (const key74 in data234) {
          if (!(key74 === "longest_request_seconds" || key74 === "memory_mb" || key74 === "outbound_internet" || pattern173.test(key74))) {
            if (!validate21(data234[key74], { instancePath: instancePath + "/limits/" + key74.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data234, parentDataProperty: key74, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data234.longest_request_seconds !== void 0) {
          let data236 = data234.longest_request_seconds;
          if (!(typeof data236 == "number" && (!(data236 % 1) && !isNaN(data236)) && isFinite(data236))) {
            const err698 = { instancePath: instancePath + "/limits/longest_request_seconds", schemaPath: "#/properties/limits/properties/longest_request_seconds/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            if (vErrors === null) {
              vErrors = [err698];
            } else {
              vErrors.push(err698);
            }
            errors++;
          }
          if (typeof data236 == "number" && isFinite(data236)) {
            if (data236 < 1 || isNaN(data236)) {
              const err699 = { instancePath: instancePath + "/limits/longest_request_seconds", schemaPath: "#/properties/limits/properties/longest_request_seconds/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
              if (vErrors === null) {
                vErrors = [err699];
              } else {
                vErrors.push(err699);
              }
              errors++;
            }
          }
        }
        if (data234.memory_mb !== void 0) {
          let data237 = data234.memory_mb;
          if (!(typeof data237 == "number" && (!(data237 % 1) && !isNaN(data237)) && isFinite(data237))) {
            const err700 = { instancePath: instancePath + "/limits/memory_mb", schemaPath: "#/properties/limits/properties/memory_mb/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
            if (vErrors === null) {
              vErrors = [err700];
            } else {
              vErrors.push(err700);
            }
            errors++;
          }
          if (typeof data237 == "number" && isFinite(data237)) {
            if (data237 < 1 || isNaN(data237)) {
              const err701 = { instancePath: instancePath + "/limits/memory_mb", schemaPath: "#/properties/limits/properties/memory_mb/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
              if (vErrors === null) {
                vErrors = [err701];
              } else {
                vErrors.push(err701);
              }
              errors++;
            }
          }
        }
        if (data234.outbound_internet !== void 0) {
          if (typeof data234.outbound_internet !== "boolean") {
            const err702 = { instancePath: instancePath + "/limits/outbound_internet", schemaPath: "#/properties/limits/properties/outbound_internet/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
            if (vErrors === null) {
              vErrors = [err702];
            } else {
              vErrors.push(err702);
            }
            errors++;
          }
        }
        for (const key75 in data234) {
          if (pattern173.test(key75)) {
            const err703 = { instancePath: instancePath + "/limits/" + key75.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/limits/patternProperties/%5E(%3F!(%3F%3Alongest_request_seconds%7Cmemory_mb%7Coutbound_internet)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err703];
            } else {
              vErrors.push(err703);
            }
            errors++;
          }
        }
      } else {
        const err704 = { instancePath: instancePath + "/limits", schemaPath: "#/properties/limits/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err704];
        } else {
          vErrors.push(err704);
        }
        errors++;
      }
    }
    if (data.previews !== void 0) {
      let data240 = data.previews;
      if (data240 && typeof data240 == "object" && !Array.isArray(data240)) {
        if (data240.wanted === void 0) {
          const err705 = { instancePath: instancePath + "/previews", schemaPath: "#/properties/previews/required", keyword: "required", params: { missingProperty: "wanted" }, message: "must have required property 'wanted'" };
          if (vErrors === null) {
            vErrors = [err705];
          } else {
            vErrors.push(err705);
          }
          errors++;
        }
        if (data240.data === void 0) {
          const err706 = { instancePath: instancePath + "/previews", schemaPath: "#/properties/previews/required", keyword: "required", params: { missingProperty: "data" }, message: "must have required property 'data'" };
          if (vErrors === null) {
            vErrors = [err706];
          } else {
            vErrors.push(err706);
          }
          errors++;
        }
        for (const key76 in data240) {
          const _errs813 = errors;
          if (typeof key76 !== "string") {
            const err707 = { instancePath: instancePath + "/previews", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string", propertyName: key76 };
            if (vErrors === null) {
              vErrors = [err707];
            } else {
              vErrors.push(err707);
            }
            errors++;
          }
          const _errs816 = errors;
          const _errs817 = errors;
          if (typeof key76 === "string") {
            if (!pattern4.test(key76)) {
              const err708 = {};
              if (vErrors === null) {
                vErrors = [err708];
              } else {
                vErrors.push(err708);
              }
              errors++;
            }
          }
          var valid425 = _errs817 === errors;
          if (valid425) {
            const err709 = { instancePath: instancePath + "/previews", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid", propertyName: key76 };
            if (vErrors === null) {
              vErrors = [err709];
            } else {
              vErrors.push(err709);
            }
            errors++;
          } else {
            errors = _errs816;
            if (vErrors !== null) {
              if (_errs816) {
                vErrors.length = _errs816;
              } else {
                vErrors = null;
              }
            }
          }
          if (typeof key76 === "string") {
            if (!pattern5.test(key76)) {
              const err710 = { instancePath: instancePath + "/previews", schemaPath: "#/properties/previews/propertyNames/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9_]{0,63}$" }, message: 'must match pattern "^[a-z][a-z0-9_]{0,63}$"', propertyName: key76 };
              if (vErrors === null) {
                vErrors = [err710];
              } else {
                vErrors.push(err710);
              }
              errors++;
            }
          }
          var valid423 = _errs813 === errors;
          if (!valid423) {
            const err711 = { instancePath: instancePath + "/previews", schemaPath: "#/properties/previews/propertyNames", keyword: "propertyNames", params: { propertyName: key76 }, message: "property name must be valid" };
            if (vErrors === null) {
              vErrors = [err711];
            } else {
              vErrors.push(err711);
            }
            errors++;
          }
        }
        for (const key77 in data240) {
          if (!(key77 === "wanted" || key77 === "data" || pattern177.test(key77))) {
            if (!validate21(data240[key77], { instancePath: instancePath + "/previews/" + key77.replace(/~/g, "~0").replace(/\//g, "~1"), parentData: data240, parentDataProperty: key77, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
          }
        }
        if (data240.wanted !== void 0) {
          if (typeof data240.wanted !== "boolean") {
            const err712 = { instancePath: instancePath + "/previews/wanted", schemaPath: "#/properties/previews/properties/wanted/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
            if (vErrors === null) {
              vErrors = [err712];
            } else {
              vErrors.push(err712);
            }
            errors++;
          }
        }
        if (data240.data !== void 0) {
          if ("separate-database" !== data240.data) {
            const err713 = { instancePath: instancePath + "/previews/data", schemaPath: "#/properties/previews/properties/data/const", keyword: "const", params: { allowedValue: "separate-database" }, message: "must be equal to constant" };
            if (vErrors === null) {
              vErrors = [err713];
            } else {
              vErrors.push(err713);
            }
            errors++;
          }
        }
        for (const key78 in data240) {
          if (pattern177.test(key78)) {
            const err714 = { instancePath: instancePath + "/previews/" + key78.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/properties/previews/patternProperties/%5E(%3F!(%3F%3Awanted%7Cdata)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
            if (vErrors === null) {
              vErrors = [err714];
            } else {
              vErrors.push(err714);
            }
            errors++;
          }
        }
      } else {
        const err715 = { instancePath: instancePath + "/previews", schemaPath: "#/properties/previews/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err715];
        } else {
          vErrors.push(err715);
        }
        errors++;
      }
    }
    for (const key79 in data) {
      if (pattern6.test(key79)) {
        const err716 = { instancePath: instancePath + "/" + key79.replace(/~/g, "~0").replace(/\//g, "~1"), schemaPath: "#/patternProperties/%5E(%3F!(%3F%3Aschema_version%7Ctool%7Cimage%7Cprocesses%7Chealth%7Cconfig%7Cpostgres%7Cfiles%7Cemail%7Cjobs%7Csign_in%7Cai%7Caccess%7Cresidency%7Cdata_risk%7Crecovery%7Climits%7Cpreviews)%24).*(%3F%3A%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BoO%5D%5BrR%5D%5BdD%5D%7C%5BpP%5D%5BaA%5D%5BsS%5D%5BsS%5D%5BwW%5D%5BdD%5D%7C%5BsS%5D%5BeE%5D%5BcC%5D%5BrR%5D%5BeE%5D%5BtT%5D%7C%5BtT%5D%5BoO%5D%5BkK%5D%5BeE%5D%5BnN%5D%7C%5BkK%5D%5BeE%5D%5ByY%5D%7C%5BcC%5D%5BrR%5D%5BeE%5D%5BdD%5D%5BeE%5D%5BnN%5D%5BtT%5D%5BiI%5D%5BaA%5D%5BlL%5D).*/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
        if (vErrors === null) {
          vErrors = [err716];
        } else {
          vErrors.push(err716);
        }
        errors++;
      }
    }
  } else {
    const err717 = { instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" };
    if (vErrors === null) {
      vErrors = [err717];
    } else {
      vErrors.push(err717);
    }
    errors++;
  }
  validate20.errors = vErrors;
  return errors === 0;
}
validate20.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };

module.exports.schemaHash = "08aa8e434973991486ad3f78f9d21026ed955a4686c8ac936d2fdc97781c17ab";
