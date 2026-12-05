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

// <stdin>
module.exports = validate20;
module.exports.default = validate20;
var pattern4 = new RegExp("(?:[a-zA-Z][a-zA-Z0-9+.-]*://[^/\\s?#]*@|-----[bB][eE][gG][iI][nN]|(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[sS][iI][gG]|[kK][eE][yY])\\s*=|(?:AKIA|ASIA)[A-Z0-9]{16}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_-]{20,})|[A-Za-z][A-Za-z0-9+.-]*://", "u");
var pattern5 = new RegExp("^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$", "u");
var pattern9 = new RegExp("^(?!.*\\.\\.)[A-Za-z0-9_][A-Za-z0-9_./-]*$", "u");
var pattern7 = new RegExp("^(?!.*(?:^|/)\\.\\.(?:/|$))[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*$", "u");
function validate22(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
  let vErrors = null;
  let errors = 0;
  const evaluated0 = validate22.evaluated;
  if (evaluated0.dynamicProps) {
    evaluated0.props = void 0;
  }
  if (evaluated0.dynamicItems) {
    evaluated0.items = void 0;
  }
  if (typeof data !== "string") {
    validate22.errors = [{ instancePath, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
    return false;
  }
  const _errs4 = errors;
  const _errs5 = errors;
  if (typeof data === "string") {
    if (!pattern4.test(data)) {
      const err0 = {};
      if (vErrors === null) {
        vErrors = [err0];
      } else {
        vErrors.push(err0);
      }
      errors++;
    }
  }
  var valid2 = _errs5 === errors;
  if (valid2) {
    validate22.errors = [{ instancePath, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" }];
    return false;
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
  if (errors === 0) {
    if (typeof data === "string") {
      if (!pattern7.test(data)) {
        validate22.errors = [{ instancePath, schemaPath: "#/pattern", keyword: "pattern", params: { pattern: "^(?!.*(?:^|/)\\.\\.(?:/|$))[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*$" }, message: 'must match pattern "^(?!.*(?:^|/)\\.\\.(?:/|$))[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*$"' }];
        return false;
      }
    } else {
      validate22.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
      return false;
    }
  }
  validate22.errors = vErrors;
  return errors === 0;
}
validate22.evaluated = { "dynamicProps": false, "dynamicItems": false };
var pattern11 = new RegExp("^[a-f0-9]{40}$", "u");
var func1 = require_ucs2length().default;
function validate24(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
  let vErrors = null;
  let errors = 0;
  const evaluated0 = validate24.evaluated;
  if (evaluated0.dynamicProps) {
    evaluated0.props = void 0;
  }
  if (evaluated0.dynamicItems) {
    evaluated0.items = void 0;
  }
  if (typeof data !== "string") {
    validate24.errors = [{ instancePath, schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
    return false;
  }
  const _errs4 = errors;
  const _errs5 = errors;
  if (typeof data === "string") {
    if (!pattern4.test(data)) {
      const err0 = {};
      if (vErrors === null) {
        vErrors = [err0];
      } else {
        vErrors.push(err0);
      }
      errors++;
    }
  }
  var valid2 = _errs5 === errors;
  if (valid2) {
    validate24.errors = [{ instancePath, schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" }];
    return false;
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
  if (errors === 0) {
    if (typeof data === "string") {
      if (func1(data) > 40) {
        validate24.errors = [{ instancePath, schemaPath: "#/maxLength", keyword: "maxLength", params: { limit: 40 }, message: "must NOT have more than 40 characters" }];
        return false;
      } else {
        if (func1(data) < 40) {
          validate24.errors = [{ instancePath, schemaPath: "#/minLength", keyword: "minLength", params: { limit: 40 }, message: "must NOT have fewer than 40 characters" }];
          return false;
        } else {
          if (!pattern11.test(data)) {
            validate24.errors = [{ instancePath, schemaPath: "#/pattern", keyword: "pattern", params: { pattern: "^[a-f0-9]{40}$" }, message: 'must match pattern "^[a-f0-9]{40}$"' }];
            return false;
          }
        }
      }
    } else {
      validate24.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
      return false;
    }
  }
  validate24.errors = vErrors;
  return errors === 0;
}
validate24.evaluated = { "dynamicProps": false, "dynamicItems": false };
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
  let passing0 = null;
  const _errs1 = errors;
  if (errors === _errs1) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.action === void 0 && (missing0 = "action") || data.tool === void 0 && (missing0 = "tool") || data.handover === void 0 && (missing0 = "handover") || data.branch === void 0 && (missing0 = "branch") || data.commit === void 0 && (missing0 = "commit")) {
        const err0 = { instancePath, schemaPath: "#/oneOf/0/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" };
        if (vErrors === null) {
          vErrors = [err0];
        } else {
          vErrors.push(err0);
        }
        errors++;
      } else {
        const _errs3 = errors;
        for (const key0 in data) {
          if (!(key0 === "action" || key0 === "tool" || key0 === "handover" || key0 === "branch" || key0 === "commit" || key0 === "migration")) {
            const err1 = { instancePath, schemaPath: "#/oneOf/0/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" };
            if (vErrors === null) {
              vErrors = [err1];
            } else {
              vErrors.push(err1);
            }
            errors++;
            break;
          }
        }
        if (_errs3 === errors) {
          if (data.action !== void 0) {
            const _errs4 = errors;
            if ("preview" !== data.action) {
              const err2 = { instancePath: instancePath + "/action", schemaPath: "#/oneOf/0/properties/action/const", keyword: "const", params: { allowedValue: "preview" }, message: "must be equal to constant" };
              if (vErrors === null) {
                vErrors = [err2];
              } else {
                vErrors.push(err2);
              }
              errors++;
            }
            var valid1 = _errs4 === errors;
          } else {
            var valid1 = true;
          }
          if (valid1) {
            if (data.tool !== void 0) {
              let data1 = data.tool;
              const _errs5 = errors;
              if (typeof data1 !== "string") {
                const err3 = { instancePath: instancePath + "/tool", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err3];
                } else {
                  vErrors.push(err3);
                }
                errors++;
              }
              const _errs10 = errors;
              const _errs11 = errors;
              if (typeof data1 === "string") {
                if (!pattern4.test(data1)) {
                  const err4 = {};
                  if (vErrors === null) {
                    vErrors = [err4];
                  } else {
                    vErrors.push(err4);
                  }
                  errors++;
                }
              }
              var valid4 = _errs11 === errors;
              if (valid4) {
                const err5 = { instancePath: instancePath + "/tool", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err5];
                } else {
                  vErrors.push(err5);
                }
                errors++;
              } else {
                errors = _errs10;
                if (vErrors !== null) {
                  if (_errs10) {
                    vErrors.length = _errs10;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (errors === _errs5) {
                if (typeof data1 === "string") {
                  if (!pattern5.test(data1)) {
                    const err6 = { instancePath: instancePath + "/tool", schemaPath: "#/oneOf/0/properties/tool/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$" }, message: 'must match pattern "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$"' };
                    if (vErrors === null) {
                      vErrors = [err6];
                    } else {
                      vErrors.push(err6);
                    }
                    errors++;
                  }
                } else {
                  const err7 = { instancePath: instancePath + "/tool", schemaPath: "#/oneOf/0/properties/tool/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                  if (vErrors === null) {
                    vErrors = [err7];
                  } else {
                    vErrors.push(err7);
                  }
                  errors++;
                }
              }
              var valid1 = _errs5 === errors;
            } else {
              var valid1 = true;
            }
            if (valid1) {
              if (data.handover !== void 0) {
                const _errs12 = errors;
                if (!validate22(data.handover, { instancePath: instancePath + "/handover", parentData: data, parentDataProperty: "handover", rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate22.errors : vErrors.concat(validate22.errors);
                  errors = vErrors.length;
                }
                var valid1 = _errs12 === errors;
              } else {
                var valid1 = true;
              }
              if (valid1) {
                if (data.branch !== void 0) {
                  let data3 = data.branch;
                  const _errs13 = errors;
                  if (typeof data3 !== "string") {
                    const err8 = { instancePath: instancePath + "/branch", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err8];
                    } else {
                      vErrors.push(err8);
                    }
                    errors++;
                  }
                  const _errs18 = errors;
                  const _errs19 = errors;
                  if (typeof data3 === "string") {
                    if (!pattern4.test(data3)) {
                      const err9 = {};
                      if (vErrors === null) {
                        vErrors = [err9];
                      } else {
                        vErrors.push(err9);
                      }
                      errors++;
                    }
                  }
                  var valid7 = _errs19 === errors;
                  if (valid7) {
                    const err10 = { instancePath: instancePath + "/branch", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err10];
                    } else {
                      vErrors.push(err10);
                    }
                    errors++;
                  } else {
                    errors = _errs18;
                    if (vErrors !== null) {
                      if (_errs18) {
                        vErrors.length = _errs18;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (errors === _errs13) {
                    if (typeof data3 === "string") {
                      if (!pattern9.test(data3)) {
                        const err11 = { instancePath: instancePath + "/branch", schemaPath: "#/oneOf/0/properties/branch/pattern", keyword: "pattern", params: { pattern: "^(?!.*\\.\\.)[A-Za-z0-9_][A-Za-z0-9_./-]*$" }, message: 'must match pattern "^(?!.*\\.\\.)[A-Za-z0-9_][A-Za-z0-9_./-]*$"' };
                        if (vErrors === null) {
                          vErrors = [err11];
                        } else {
                          vErrors.push(err11);
                        }
                        errors++;
                      }
                    } else {
                      const err12 = { instancePath: instancePath + "/branch", schemaPath: "#/oneOf/0/properties/branch/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err12];
                      } else {
                        vErrors.push(err12);
                      }
                      errors++;
                    }
                  }
                  var valid1 = _errs13 === errors;
                } else {
                  var valid1 = true;
                }
                if (valid1) {
                  if (data.commit !== void 0) {
                    const _errs20 = errors;
                    if (!validate24(data.commit, { instancePath: instancePath + "/commit", parentData: data, parentDataProperty: "commit", rootData, dynamicAnchors })) {
                      vErrors = vErrors === null ? validate24.errors : vErrors.concat(validate24.errors);
                      errors = vErrors.length;
                    }
                    var valid1 = _errs20 === errors;
                  } else {
                    var valid1 = true;
                  }
                  if (valid1) {
                    if (data.migration !== void 0) {
                      const _errs21 = errors;
                      if (typeof data.migration !== "boolean") {
                        const err13 = { instancePath: instancePath + "/migration", schemaPath: "#/oneOf/0/properties/migration/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                        if (vErrors === null) {
                          vErrors = [err13];
                        } else {
                          vErrors.push(err13);
                        }
                        errors++;
                      }
                      var valid1 = _errs21 === errors;
                    } else {
                      var valid1 = true;
                    }
                  }
                }
              }
            }
          }
        }
      }
    } else {
      const err14 = { instancePath, schemaPath: "#/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err14];
      } else {
        vErrors.push(err14);
      }
      errors++;
    }
  }
  var _valid0 = _errs1 === errors;
  if (_valid0) {
    valid0 = true;
    passing0 = 0;
    var props0 = true;
  }
  const _errs23 = errors;
  if (errors === _errs23) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing1;
      if (data.action === void 0 && (missing1 = "action") || data.tool === void 0 && (missing1 = "tool") || data.handover === void 0 && (missing1 = "handover") || data.minutes === void 0 && (missing1 = "minutes")) {
        const err15 = { instancePath, schemaPath: "#/oneOf/1/required", keyword: "required", params: { missingProperty: missing1 }, message: "must have required property '" + missing1 + "'" };
        if (vErrors === null) {
          vErrors = [err15];
        } else {
          vErrors.push(err15);
        }
        errors++;
      } else {
        const _errs25 = errors;
        for (const key1 in data) {
          if (!(key1 === "action" || key1 === "tool" || key1 === "handover" || key1 === "minutes")) {
            const err16 = { instancePath, schemaPath: "#/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" };
            if (vErrors === null) {
              vErrors = [err16];
            } else {
              vErrors.push(err16);
            }
            errors++;
            break;
          }
        }
        if (_errs25 === errors) {
          if (data.action !== void 0) {
            const _errs26 = errors;
            if ("logs" !== data.action) {
              const err17 = { instancePath: instancePath + "/action", schemaPath: "#/oneOf/1/properties/action/const", keyword: "const", params: { allowedValue: "logs" }, message: "must be equal to constant" };
              if (vErrors === null) {
                vErrors = [err17];
              } else {
                vErrors.push(err17);
              }
              errors++;
            }
            var valid8 = _errs26 === errors;
          } else {
            var valid8 = true;
          }
          if (valid8) {
            if (data.tool !== void 0) {
              let data7 = data.tool;
              const _errs27 = errors;
              if (typeof data7 !== "string") {
                const err18 = { instancePath: instancePath + "/tool", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                if (vErrors === null) {
                  vErrors = [err18];
                } else {
                  vErrors.push(err18);
                }
                errors++;
              }
              const _errs32 = errors;
              const _errs33 = errors;
              if (typeof data7 === "string") {
                if (!pattern4.test(data7)) {
                  const err19 = {};
                  if (vErrors === null) {
                    vErrors = [err19];
                  } else {
                    vErrors.push(err19);
                  }
                  errors++;
                }
              }
              var valid11 = _errs33 === errors;
              if (valid11) {
                const err20 = { instancePath: instancePath + "/tool", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                if (vErrors === null) {
                  vErrors = [err20];
                } else {
                  vErrors.push(err20);
                }
                errors++;
              } else {
                errors = _errs32;
                if (vErrors !== null) {
                  if (_errs32) {
                    vErrors.length = _errs32;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (errors === _errs27) {
                if (typeof data7 === "string") {
                  if (!pattern5.test(data7)) {
                    const err21 = { instancePath: instancePath + "/tool", schemaPath: "#/oneOf/1/properties/tool/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$" }, message: 'must match pattern "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$"' };
                    if (vErrors === null) {
                      vErrors = [err21];
                    } else {
                      vErrors.push(err21);
                    }
                    errors++;
                  }
                } else {
                  const err22 = { instancePath: instancePath + "/tool", schemaPath: "#/oneOf/1/properties/tool/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                  if (vErrors === null) {
                    vErrors = [err22];
                  } else {
                    vErrors.push(err22);
                  }
                  errors++;
                }
              }
              var valid8 = _errs27 === errors;
            } else {
              var valid8 = true;
            }
            if (valid8) {
              if (data.handover !== void 0) {
                const _errs34 = errors;
                if (!validate22(data.handover, { instancePath: instancePath + "/handover", parentData: data, parentDataProperty: "handover", rootData, dynamicAnchors })) {
                  vErrors = vErrors === null ? validate22.errors : vErrors.concat(validate22.errors);
                  errors = vErrors.length;
                }
                var valid8 = _errs34 === errors;
              } else {
                var valid8 = true;
              }
              if (valid8) {
                if (data.minutes !== void 0) {
                  let data9 = data.minutes;
                  const _errs35 = errors;
                  if (!(typeof data9 == "number" && (!(data9 % 1) && !isNaN(data9)) && isFinite(data9))) {
                    const err23 = { instancePath: instancePath + "/minutes", schemaPath: "#/oneOf/1/properties/minutes/type", keyword: "type", params: { type: "integer" }, message: "must be integer" };
                    if (vErrors === null) {
                      vErrors = [err23];
                    } else {
                      vErrors.push(err23);
                    }
                    errors++;
                  }
                  if (errors === _errs35) {
                    if (typeof data9 == "number" && isFinite(data9)) {
                      if (data9 > 1440 || isNaN(data9)) {
                        const err24 = { instancePath: instancePath + "/minutes", schemaPath: "#/oneOf/1/properties/minutes/maximum", keyword: "maximum", params: { comparison: "<=", limit: 1440 }, message: "must be <= 1440" };
                        if (vErrors === null) {
                          vErrors = [err24];
                        } else {
                          vErrors.push(err24);
                        }
                        errors++;
                      } else {
                        if (data9 < 1 || isNaN(data9)) {
                          const err25 = { instancePath: instancePath + "/minutes", schemaPath: "#/oneOf/1/properties/minutes/minimum", keyword: "minimum", params: { comparison: ">=", limit: 1 }, message: "must be >= 1" };
                          if (vErrors === null) {
                            vErrors = [err25];
                          } else {
                            vErrors.push(err25);
                          }
                          errors++;
                        }
                      }
                    }
                  }
                  var valid8 = _errs35 === errors;
                } else {
                  var valid8 = true;
                }
              }
            }
          }
        }
      }
    } else {
      const err26 = { instancePath, schemaPath: "#/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err26];
      } else {
        vErrors.push(err26);
      }
      errors++;
    }
  }
  var _valid0 = _errs23 === errors;
  if (_valid0 && valid0) {
    valid0 = false;
    passing0 = [passing0, 1];
  } else {
    if (_valid0) {
      valid0 = true;
      passing0 = 1;
      if (props0 !== true) {
        props0 = true;
      }
    }
    const _errs37 = errors;
    if (errors === _errs37) {
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing2;
        if (data.action === void 0 && (missing2 = "action") || data.tool === void 0 && (missing2 = "tool") || data.handover === void 0 && (missing2 = "handover")) {
          const err27 = { instancePath, schemaPath: "#/oneOf/2/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" };
          if (vErrors === null) {
            vErrors = [err27];
          } else {
            vErrors.push(err27);
          }
          errors++;
        } else {
          const _errs39 = errors;
          for (const key2 in data) {
            if (!(key2 === "action" || key2 === "tool" || key2 === "handover")) {
              const err28 = { instancePath, schemaPath: "#/oneOf/2/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" };
              if (vErrors === null) {
                vErrors = [err28];
              } else {
                vErrors.push(err28);
              }
              errors++;
              break;
            }
          }
          if (_errs39 === errors) {
            if (data.action !== void 0) {
              const _errs40 = errors;
              if ("health" !== data.action) {
                const err29 = { instancePath: instancePath + "/action", schemaPath: "#/oneOf/2/properties/action/const", keyword: "const", params: { allowedValue: "health" }, message: "must be equal to constant" };
                if (vErrors === null) {
                  vErrors = [err29];
                } else {
                  vErrors.push(err29);
                }
                errors++;
              }
              var valid12 = _errs40 === errors;
            } else {
              var valid12 = true;
            }
            if (valid12) {
              if (data.tool !== void 0) {
                let data11 = data.tool;
                const _errs41 = errors;
                if (typeof data11 !== "string") {
                  const err30 = { instancePath: instancePath + "/tool", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                  if (vErrors === null) {
                    vErrors = [err30];
                  } else {
                    vErrors.push(err30);
                  }
                  errors++;
                }
                const _errs46 = errors;
                const _errs47 = errors;
                if (typeof data11 === "string") {
                  if (!pattern4.test(data11)) {
                    const err31 = {};
                    if (vErrors === null) {
                      vErrors = [err31];
                    } else {
                      vErrors.push(err31);
                    }
                    errors++;
                  }
                }
                var valid15 = _errs47 === errors;
                if (valid15) {
                  const err32 = { instancePath: instancePath + "/tool", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                  if (vErrors === null) {
                    vErrors = [err32];
                  } else {
                    vErrors.push(err32);
                  }
                  errors++;
                } else {
                  errors = _errs46;
                  if (vErrors !== null) {
                    if (_errs46) {
                      vErrors.length = _errs46;
                    } else {
                      vErrors = null;
                    }
                  }
                }
                if (errors === _errs41) {
                  if (typeof data11 === "string") {
                    if (!pattern5.test(data11)) {
                      const err33 = { instancePath: instancePath + "/tool", schemaPath: "#/oneOf/2/properties/tool/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$" }, message: 'must match pattern "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$"' };
                      if (vErrors === null) {
                        vErrors = [err33];
                      } else {
                        vErrors.push(err33);
                      }
                      errors++;
                    }
                  } else {
                    const err34 = { instancePath: instancePath + "/tool", schemaPath: "#/oneOf/2/properties/tool/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err34];
                    } else {
                      vErrors.push(err34);
                    }
                    errors++;
                  }
                }
                var valid12 = _errs41 === errors;
              } else {
                var valid12 = true;
              }
              if (valid12) {
                if (data.handover !== void 0) {
                  const _errs48 = errors;
                  if (!validate22(data.handover, { instancePath: instancePath + "/handover", parentData: data, parentDataProperty: "handover", rootData, dynamicAnchors })) {
                    vErrors = vErrors === null ? validate22.errors : vErrors.concat(validate22.errors);
                    errors = vErrors.length;
                  }
                  var valid12 = _errs48 === errors;
                } else {
                  var valid12 = true;
                }
              }
            }
          }
        }
      } else {
        const err35 = { instancePath, schemaPath: "#/oneOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err35];
        } else {
          vErrors.push(err35);
        }
        errors++;
      }
    }
    var _valid0 = _errs37 === errors;
    if (_valid0 && valid0) {
      valid0 = false;
      passing0 = [passing0, 2];
    } else {
      if (_valid0) {
        valid0 = true;
        passing0 = 2;
        if (props0 !== true) {
          props0 = true;
        }
      }
      const _errs49 = errors;
      if (errors === _errs49) {
        if (data && typeof data == "object" && !Array.isArray(data)) {
          let missing3;
          if (data.action === void 0 && (missing3 = "action") || data.tool === void 0 && (missing3 = "tool") || data.handover === void 0 && (missing3 = "handover") || data.commit === void 0 && (missing3 = "commit")) {
            const err36 = { instancePath, schemaPath: "#/oneOf/3/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" };
            if (vErrors === null) {
              vErrors = [err36];
            } else {
              vErrors.push(err36);
            }
            errors++;
          } else {
            const _errs51 = errors;
            for (const key3 in data) {
              if (!(key3 === "action" || key3 === "tool" || key3 === "handover" || key3 === "commit" || key3 === "migration")) {
                const err37 = { instancePath, schemaPath: "#/oneOf/3/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" };
                if (vErrors === null) {
                  vErrors = [err37];
                } else {
                  vErrors.push(err37);
                }
                errors++;
                break;
              }
            }
            if (_errs51 === errors) {
              if (data.action !== void 0) {
                const _errs52 = errors;
                if ("release" !== data.action) {
                  const err38 = { instancePath: instancePath + "/action", schemaPath: "#/oneOf/3/properties/action/const", keyword: "const", params: { allowedValue: "release" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err38];
                  } else {
                    vErrors.push(err38);
                  }
                  errors++;
                }
                var valid16 = _errs52 === errors;
              } else {
                var valid16 = true;
              }
              if (valid16) {
                if (data.tool !== void 0) {
                  let data14 = data.tool;
                  const _errs53 = errors;
                  if (typeof data14 !== "string") {
                    const err39 = { instancePath: instancePath + "/tool", schemaPath: "#/$defs/freeText/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err39];
                    } else {
                      vErrors.push(err39);
                    }
                    errors++;
                  }
                  const _errs58 = errors;
                  const _errs59 = errors;
                  if (typeof data14 === "string") {
                    if (!pattern4.test(data14)) {
                      const err40 = {};
                      if (vErrors === null) {
                        vErrors = [err40];
                      } else {
                        vErrors.push(err40);
                      }
                      errors++;
                    }
                  }
                  var valid19 = _errs59 === errors;
                  if (valid19) {
                    const err41 = { instancePath: instancePath + "/tool", schemaPath: "#/$defs/freeText/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err41];
                    } else {
                      vErrors.push(err41);
                    }
                    errors++;
                  } else {
                    errors = _errs58;
                    if (vErrors !== null) {
                      if (_errs58) {
                        vErrors.length = _errs58;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (errors === _errs53) {
                    if (typeof data14 === "string") {
                      if (!pattern5.test(data14)) {
                        const err42 = { instancePath: instancePath + "/tool", schemaPath: "#/oneOf/3/properties/tool/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$" }, message: 'must match pattern "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$"' };
                        if (vErrors === null) {
                          vErrors = [err42];
                        } else {
                          vErrors.push(err42);
                        }
                        errors++;
                      }
                    } else {
                      const err43 = { instancePath: instancePath + "/tool", schemaPath: "#/oneOf/3/properties/tool/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err43];
                      } else {
                        vErrors.push(err43);
                      }
                      errors++;
                    }
                  }
                  var valid16 = _errs53 === errors;
                } else {
                  var valid16 = true;
                }
                if (valid16) {
                  if (data.handover !== void 0) {
                    const _errs60 = errors;
                    if (!validate22(data.handover, { instancePath: instancePath + "/handover", parentData: data, parentDataProperty: "handover", rootData, dynamicAnchors })) {
                      vErrors = vErrors === null ? validate22.errors : vErrors.concat(validate22.errors);
                      errors = vErrors.length;
                    }
                    var valid16 = _errs60 === errors;
                  } else {
                    var valid16 = true;
                  }
                  if (valid16) {
                    if (data.commit !== void 0) {
                      const _errs61 = errors;
                      if (!validate24(data.commit, { instancePath: instancePath + "/commit", parentData: data, parentDataProperty: "commit", rootData, dynamicAnchors })) {
                        vErrors = vErrors === null ? validate24.errors : vErrors.concat(validate24.errors);
                        errors = vErrors.length;
                      }
                      var valid16 = _errs61 === errors;
                    } else {
                      var valid16 = true;
                    }
                    if (valid16) {
                      if (data.migration !== void 0) {
                        const _errs62 = errors;
                        if (typeof data.migration !== "boolean") {
                          const err44 = { instancePath: instancePath + "/migration", schemaPath: "#/oneOf/3/properties/migration/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                          if (vErrors === null) {
                            vErrors = [err44];
                          } else {
                            vErrors.push(err44);
                          }
                          errors++;
                        }
                        var valid16 = _errs62 === errors;
                      } else {
                        var valid16 = true;
                      }
                    }
                  }
                }
              }
            }
          }
        } else {
          const err45 = { instancePath, schemaPath: "#/oneOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err45];
          } else {
            vErrors.push(err45);
          }
          errors++;
        }
      }
      var _valid0 = _errs49 === errors;
      if (_valid0 && valid0) {
        valid0 = false;
        passing0 = [passing0, 3];
      } else {
        if (_valid0) {
          valid0 = true;
          passing0 = 3;
          if (props0 !== true) {
            props0 = true;
          }
        }
      }
    }
  }
  if (!valid0) {
    const err46 = { instancePath, schemaPath: "#/oneOf", keyword: "oneOf", params: { passingSchemas: passing0 }, message: "must match exactly one schema in oneOf" };
    if (vErrors === null) {
      vErrors = [err46];
    } else {
      vErrors.push(err46);
    }
    errors++;
    validate21.errors = vErrors;
    return false;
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
  evaluated0.props = props0;
  return errors === 0;
}
validate21.evaluated = { "dynamicProps": true, "dynamicItems": false };
var schema42 = { "description": "A result echoes its request action and, for preview and release, commit and migration (false if omitted on the request). Validate the request first, then constrain this schema with const values from that request for those fields. Draft 2020-12 cannot compare values across separate documents; this schema alone validates the result shape, not the binding. All statuses require the same binding fields. Only release may be held, with one fixed reason. Results are transient and do not belong in handover.json or host-record.json.", "oneOf": [{ "type": "object", "properties": { "action": { "const": "preview" }, "status": { "enum": ["passed", "failed", "could-not-check"] }, "location": { "$ref": "#/$defs/reference" }, "evidence": { "$ref": "#/$defs/reference" }, "commit": { "$ref": "#/$defs/commit" }, "migration": { "type": "boolean" }, "rehearsal": { "$ref": "#/$defs/rehearsal" } }, "required": ["action", "status", "evidence", "commit", "migration", "rehearsal"], "additionalProperties": false, "allOf": [{ "if": { "properties": { "migration": { "const": true } }, "required": ["migration"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "enum": ["passed", "failed", "could-not-check"] } } } } }, "else": { "properties": { "rehearsal": { "properties": { "status": { "const": "not-needed" } } } } } }, { "if": { "properties": { "status": { "const": "passed" } }, "required": ["status"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "enum": ["passed", "not-needed"] } } } } } }] }, { "type": "object", "properties": { "action": { "const": "logs" }, "status": { "enum": ["passed", "failed", "could-not-check"] }, "location": { "$ref": "#/$defs/reference" }, "evidence": { "$ref": "#/$defs/reference" } }, "required": ["action", "status", "evidence"], "additionalProperties": false }, { "type": "object", "properties": { "action": { "const": "health" }, "status": { "enum": ["passed", "failed", "could-not-check"] }, "location": { "$ref": "#/$defs/reference" }, "evidence": { "$ref": "#/$defs/reference" }, "running_commit": { "anyOf": [{ "$ref": "#/$defs/commit" }, { "type": "null" }], "description": "The full commit reported by the running tool, or null when it cannot be read. This may differ from the requested commit." } }, "required": ["action", "status", "evidence", "running_commit"], "additionalProperties": false }, { "type": "object", "properties": { "action": { "const": "release" }, "status": { "enum": ["passed", "failed", "could-not-check", "held"] }, "location": { "$ref": "#/$defs/reference" }, "evidence": { "$ref": "#/$defs/reference" }, "commit": { "$ref": "#/$defs/commit" }, "migration": { "type": "boolean" }, "rehearsal": { "$ref": "#/$defs/rehearsal" }, "running_commit": { "anyOf": [{ "$ref": "#/$defs/commit" }, { "type": "null" }], "description": "The full commit reported by the running tool, or null when it cannot be read. This may differ from the requested commit." }, "reason": { "enum": ["awaiting-approval", "rehearsal-failed", "rehearsal-could-not-check", "health-failed", "health-could-not-check"] } }, "required": ["action", "status", "evidence", "commit", "migration", "running_commit", "rehearsal"], "additionalProperties": false, "allOf": [{ "if": { "properties": { "migration": { "const": true } }, "required": ["migration"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "enum": ["passed", "failed", "could-not-check"] } } } } }, "else": { "properties": { "rehearsal": { "properties": { "status": { "const": "not-needed" } } } } } }, { "if": { "properties": { "status": { "const": "held" } }, "required": ["status"] }, "then": { "required": ["reason"] }, "else": { "properties": { "reason": false } } }, { "if": { "properties": { "status": { "const": "passed" } }, "required": ["status"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "enum": ["passed", "not-needed"] } } } } } }, { "if": { "properties": { "reason": { "const": "rehearsal-failed" } }, "required": ["reason"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "const": "failed" } } } } } }, { "if": { "properties": { "reason": { "const": "rehearsal-could-not-check" } }, "required": ["reason"] }, "then": { "properties": { "rehearsal": { "properties": { "status": { "const": "could-not-check" } } } } } }] }] };
var pattern18 = new RegExp("(?:[a-zA-Z][a-zA-Z0-9+.-]*://[^/\\s?#]*@|-----[bB][eE][gG][iI][nN]|(?:[pP][aA][sS][sS][wW][oO][rR][dD]|[sS][eE][cC][rR][eE][tT]|[tT][oO][kK][eE][nN]|[sS][iI][gG][nN][aA][tT][uU][rR][eE]|[sS][iI][gG]|[kK][eE][yY])\\s*=|(?:AKIA|ASIA)[A-Z0-9]{16}|gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_-]{20,})", "u");
var pattern19 = new RegExp("^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$", "u");
var func10 = Object.prototype.hasOwnProperty;
var schema45 = { "type": "object", "properties": { "status": { "enum": ["passed", "failed", "not-needed", "could-not-check"] }, "evidence": { "$ref": "#/$defs/reference" } }, "required": ["status", "evidence"], "additionalProperties": false, "description": "Every preview and release result reports the database rehearsal outcome for this commit, with an evidence reference. With no migration, the outcome is not-needed; with a migration, not-needed is refused. A passed result requires a passed or not-needed rehearsal. Evidence accepts the same credential-free HTTPS addresses or repository paths as other reference fields. Reverting code does not reverse database changes." };
function validate33(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
  let vErrors = null;
  let errors = 0;
  const evaluated0 = validate33.evaluated;
  if (evaluated0.dynamicProps) {
    evaluated0.props = void 0;
  }
  if (evaluated0.dynamicItems) {
    evaluated0.items = void 0;
  }
  if (errors === 0) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing0;
      if (data.status === void 0 && (missing0 = "status") || data.evidence === void 0 && (missing0 = "evidence")) {
        validate33.errors = [{ instancePath, schemaPath: "#/required", keyword: "required", params: { missingProperty: missing0 }, message: "must have required property '" + missing0 + "'" }];
        return false;
      } else {
        const _errs1 = errors;
        for (const key0 in data) {
          if (!(key0 === "status" || key0 === "evidence")) {
            validate33.errors = [{ instancePath, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" }];
            return false;
            break;
          }
        }
        if (_errs1 === errors) {
          if (data.status !== void 0) {
            let data0 = data.status;
            const _errs2 = errors;
            if (!(data0 === "passed" || data0 === "failed" || data0 === "not-needed" || data0 === "could-not-check")) {
              validate33.errors = [{ instancePath: instancePath + "/status", schemaPath: "#/properties/status/enum", keyword: "enum", params: { allowedValues: schema45.properties.status.enum }, message: "must be equal to one of the allowed values" }];
              return false;
            }
            var valid0 = _errs2 === errors;
          } else {
            var valid0 = true;
          }
          if (valid0) {
            if (data.evidence !== void 0) {
              let data1 = data.evidence;
              const _errs3 = errors;
              const _errs4 = errors;
              const _errs7 = errors;
              const _errs8 = errors;
              if (typeof data1 === "string") {
                if (!pattern18.test(data1)) {
                  const err0 = {};
                  if (vErrors === null) {
                    vErrors = [err0];
                  } else {
                    vErrors.push(err0);
                  }
                  errors++;
                }
              }
              var valid3 = _errs8 === errors;
              if (valid3) {
                validate33.errors = [{ instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/allOf/0/not", keyword: "not", params: {}, message: "must NOT be valid" }];
                return false;
              } else {
                errors = _errs7;
                if (vErrors !== null) {
                  if (_errs7) {
                    vErrors.length = _errs7;
                  } else {
                    vErrors = null;
                  }
                }
              }
              if (errors === _errs4) {
                if (typeof data1 === "string") {
                  if (func1(data1) > 512) {
                    validate33.errors = [{ instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/maxLength", keyword: "maxLength", params: { limit: 512 }, message: "must NOT have more than 512 characters" }];
                    return false;
                  } else {
                    if (!pattern19.test(data1)) {
                      validate33.errors = [{ instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/pattern", keyword: "pattern", params: { pattern: "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$" }, message: 'must match pattern "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$"' }];
                      return false;
                    }
                  }
                } else {
                  validate33.errors = [{ instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/type", keyword: "type", params: { type: "string" }, message: "must be string" }];
                  return false;
                }
              }
              var valid0 = _errs3 === errors;
            } else {
              var valid0 = true;
            }
          }
        }
      }
    } else {
      validate33.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }];
      return false;
    }
  }
  validate33.errors = vErrors;
  return errors === 0;
}
validate33.evaluated = { "props": true, "dynamicProps": false, "dynamicItems": false };
function validate31(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
  let vErrors = null;
  let errors = 0;
  const evaluated0 = validate31.evaluated;
  if (evaluated0.dynamicProps) {
    evaluated0.props = void 0;
  }
  if (evaluated0.dynamicItems) {
    evaluated0.items = void 0;
  }
  const _errs0 = errors;
  let valid0 = false;
  let passing0 = null;
  const _errs1 = errors;
  const _errs3 = errors;
  const _errs4 = errors;
  let valid2 = true;
  const _errs5 = errors;
  if (data && typeof data == "object" && !Array.isArray(data)) {
    let missing0;
    if (data.migration === void 0 && (missing0 = "migration")) {
      const err0 = {};
      if (vErrors === null) {
        vErrors = [err0];
      } else {
        vErrors.push(err0);
      }
      errors++;
    } else {
      if (data.migration !== void 0) {
        if (true !== data.migration) {
          const err1 = {};
          if (vErrors === null) {
            vErrors = [err1];
          } else {
            vErrors.push(err1);
          }
          errors++;
        }
      }
    }
  }
  var _valid1 = _errs5 === errors;
  errors = _errs4;
  if (vErrors !== null) {
    if (_errs4) {
      vErrors.length = _errs4;
    } else {
      vErrors = null;
    }
  }
  let ifClause0;
  if (_valid1) {
    const _errs7 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.rehearsal !== void 0) {
        let data1 = data.rehearsal;
        if (data1 && typeof data1 == "object" && !Array.isArray(data1)) {
          if (data1.status !== void 0) {
            let data2 = data1.status;
            if (!(data2 === "passed" || data2 === "failed" || data2 === "could-not-check")) {
              const err2 = { instancePath: instancePath + "/rehearsal/status", schemaPath: "#/oneOf/0/allOf/0/then/properties/rehearsal/properties/status/enum", keyword: "enum", params: { allowedValues: schema42.oneOf[0].allOf[0].then.properties.rehearsal.properties.status.enum }, message: "must be equal to one of the allowed values" };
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
    var _valid1 = _errs7 === errors;
    valid2 = _valid1;
    if (valid2) {
      var props0 = {};
      props0.rehearsal = true;
      props0.migration = true;
    }
    ifClause0 = "then";
  } else {
    const _errs10 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      if (data.rehearsal !== void 0) {
        let data3 = data.rehearsal;
        if (data3 && typeof data3 == "object" && !Array.isArray(data3)) {
          if (data3.status !== void 0) {
            if ("not-needed" !== data3.status) {
              const err3 = { instancePath: instancePath + "/rehearsal/status", schemaPath: "#/oneOf/0/allOf/0/else/properties/rehearsal/properties/status/const", keyword: "const", params: { allowedValue: "not-needed" }, message: "must be equal to constant" };
              if (vErrors === null) {
                vErrors = [err3];
              } else {
                vErrors.push(err3);
              }
              errors++;
            }
          }
        }
      }
    }
    var _valid1 = _errs10 === errors;
    valid2 = _valid1;
    if (valid2) {
      if (props0 !== true) {
        props0 = props0 || {};
        props0.rehearsal = true;
      }
    }
    ifClause0 = "else";
  }
  if (!valid2) {
    const err4 = { instancePath, schemaPath: "#/oneOf/0/allOf/0/if", keyword: "if", params: { failingKeyword: ifClause0 }, message: 'must match "' + ifClause0 + '" schema' };
    if (vErrors === null) {
      vErrors = [err4];
    } else {
      vErrors.push(err4);
    }
    errors++;
  }
  var valid1 = _errs3 === errors;
  if (valid1) {
    const _errs13 = errors;
    const _errs14 = errors;
    let valid8 = true;
    const _errs15 = errors;
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing1;
      if (data.status === void 0 && (missing1 = "status")) {
        const err5 = {};
        if (vErrors === null) {
          vErrors = [err5];
        } else {
          vErrors.push(err5);
        }
        errors++;
      } else {
        if (data.status !== void 0) {
          if ("passed" !== data.status) {
            const err6 = {};
            if (vErrors === null) {
              vErrors = [err6];
            } else {
              vErrors.push(err6);
            }
            errors++;
          }
        }
      }
    }
    var _valid2 = _errs15 === errors;
    errors = _errs14;
    if (vErrors !== null) {
      if (_errs14) {
        vErrors.length = _errs14;
      } else {
        vErrors = null;
      }
    }
    if (_valid2) {
      const _errs17 = errors;
      if (data && typeof data == "object" && !Array.isArray(data)) {
        if (data.rehearsal !== void 0) {
          let data6 = data.rehearsal;
          if (data6 && typeof data6 == "object" && !Array.isArray(data6)) {
            if (data6.status !== void 0) {
              let data7 = data6.status;
              if (!(data7 === "passed" || data7 === "not-needed")) {
                const err7 = { instancePath: instancePath + "/rehearsal/status", schemaPath: "#/oneOf/0/allOf/1/then/properties/rehearsal/properties/status/enum", keyword: "enum", params: { allowedValues: schema42.oneOf[0].allOf[1].then.properties.rehearsal.properties.status.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err7];
                } else {
                  vErrors.push(err7);
                }
                errors++;
              }
            }
          }
        }
      }
      var _valid2 = _errs17 === errors;
      valid8 = _valid2;
      if (valid8) {
        var props1 = {};
        props1.rehearsal = true;
        props1.status = true;
      }
    }
    if (!valid8) {
      const err8 = { instancePath, schemaPath: "#/oneOf/0/allOf/1/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
      if (vErrors === null) {
        vErrors = [err8];
      } else {
        vErrors.push(err8);
      }
      errors++;
    }
    var valid1 = _errs13 === errors;
    if (valid1) {
      if (props0 !== true && props1 !== void 0) {
        if (props1 === true) {
          props0 = true;
        } else {
          props0 = props0 || {};
          Object.assign(props0, props1);
        }
      }
    }
  }
  if (errors === _errs1) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing2;
      if (data.action === void 0 && (missing2 = "action") || data.status === void 0 && (missing2 = "status") || data.evidence === void 0 && (missing2 = "evidence") || data.commit === void 0 && (missing2 = "commit") || data.migration === void 0 && (missing2 = "migration") || data.rehearsal === void 0 && (missing2 = "rehearsal")) {
        const err9 = { instancePath, schemaPath: "#/oneOf/0/required", keyword: "required", params: { missingProperty: missing2 }, message: "must have required property '" + missing2 + "'" };
        if (vErrors === null) {
          vErrors = [err9];
        } else {
          vErrors.push(err9);
        }
        errors++;
      } else {
        const _errs20 = errors;
        for (const key0 in data) {
          if (!(key0 === "action" || key0 === "status" || key0 === "location" || key0 === "evidence" || key0 === "commit" || key0 === "migration" || key0 === "rehearsal")) {
            const err10 = { instancePath, schemaPath: "#/oneOf/0/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key0 }, message: "must NOT have additional properties" };
            if (vErrors === null) {
              vErrors = [err10];
            } else {
              vErrors.push(err10);
            }
            errors++;
            break;
          }
        }
        if (_errs20 === errors) {
          if (data.action !== void 0) {
            const _errs21 = errors;
            if ("preview" !== data.action) {
              const err11 = { instancePath: instancePath + "/action", schemaPath: "#/oneOf/0/properties/action/const", keyword: "const", params: { allowedValue: "preview" }, message: "must be equal to constant" };
              if (vErrors === null) {
                vErrors = [err11];
              } else {
                vErrors.push(err11);
              }
              errors++;
            }
            var valid12 = _errs21 === errors;
          } else {
            var valid12 = true;
          }
          if (valid12) {
            if (data.status !== void 0) {
              let data9 = data.status;
              const _errs22 = errors;
              if (!(data9 === "passed" || data9 === "failed" || data9 === "could-not-check")) {
                const err12 = { instancePath: instancePath + "/status", schemaPath: "#/oneOf/0/properties/status/enum", keyword: "enum", params: { allowedValues: schema42.oneOf[0].properties.status.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err12];
                } else {
                  vErrors.push(err12);
                }
                errors++;
              }
              var valid12 = _errs22 === errors;
            } else {
              var valid12 = true;
            }
            if (valid12) {
              if (data.location !== void 0) {
                let data10 = data.location;
                const _errs23 = errors;
                const _errs24 = errors;
                const _errs27 = errors;
                const _errs28 = errors;
                if (typeof data10 === "string") {
                  if (!pattern18.test(data10)) {
                    const err13 = {};
                    if (vErrors === null) {
                      vErrors = [err13];
                    } else {
                      vErrors.push(err13);
                    }
                    errors++;
                  }
                }
                var valid15 = _errs28 === errors;
                if (valid15) {
                  const err14 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/allOf/0/not", keyword: "not", params: {}, message: "must NOT be valid" };
                  if (vErrors === null) {
                    vErrors = [err14];
                  } else {
                    vErrors.push(err14);
                  }
                  errors++;
                } else {
                  errors = _errs27;
                  if (vErrors !== null) {
                    if (_errs27) {
                      vErrors.length = _errs27;
                    } else {
                      vErrors = null;
                    }
                  }
                }
                if (errors === _errs24) {
                  if (typeof data10 === "string") {
                    if (func1(data10) > 512) {
                      const err15 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/maxLength", keyword: "maxLength", params: { limit: 512 }, message: "must NOT have more than 512 characters" };
                      if (vErrors === null) {
                        vErrors = [err15];
                      } else {
                        vErrors.push(err15);
                      }
                      errors++;
                    } else {
                      if (!pattern19.test(data10)) {
                        const err16 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/pattern", keyword: "pattern", params: { pattern: "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$" }, message: 'must match pattern "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$"' };
                        if (vErrors === null) {
                          vErrors = [err16];
                        } else {
                          vErrors.push(err16);
                        }
                        errors++;
                      }
                    }
                  } else {
                    const err17 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err17];
                    } else {
                      vErrors.push(err17);
                    }
                    errors++;
                  }
                }
                var valid12 = _errs23 === errors;
              } else {
                var valid12 = true;
              }
              if (valid12) {
                if (data.evidence !== void 0) {
                  let data11 = data.evidence;
                  const _errs29 = errors;
                  const _errs30 = errors;
                  const _errs33 = errors;
                  const _errs34 = errors;
                  if (typeof data11 === "string") {
                    if (!pattern18.test(data11)) {
                      const err18 = {};
                      if (vErrors === null) {
                        vErrors = [err18];
                      } else {
                        vErrors.push(err18);
                      }
                      errors++;
                    }
                  }
                  var valid18 = _errs34 === errors;
                  if (valid18) {
                    const err19 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/allOf/0/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err19];
                    } else {
                      vErrors.push(err19);
                    }
                    errors++;
                  } else {
                    errors = _errs33;
                    if (vErrors !== null) {
                      if (_errs33) {
                        vErrors.length = _errs33;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (errors === _errs30) {
                    if (typeof data11 === "string") {
                      if (func1(data11) > 512) {
                        const err20 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/maxLength", keyword: "maxLength", params: { limit: 512 }, message: "must NOT have more than 512 characters" };
                        if (vErrors === null) {
                          vErrors = [err20];
                        } else {
                          vErrors.push(err20);
                        }
                        errors++;
                      } else {
                        if (!pattern19.test(data11)) {
                          const err21 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/pattern", keyword: "pattern", params: { pattern: "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$" }, message: 'must match pattern "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$"' };
                          if (vErrors === null) {
                            vErrors = [err21];
                          } else {
                            vErrors.push(err21);
                          }
                          errors++;
                        }
                      }
                    } else {
                      const err22 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err22];
                      } else {
                        vErrors.push(err22);
                      }
                      errors++;
                    }
                  }
                  var valid12 = _errs29 === errors;
                } else {
                  var valid12 = true;
                }
                if (valid12) {
                  if (data.commit !== void 0) {
                    const _errs35 = errors;
                    if (!validate24(data.commit, { instancePath: instancePath + "/commit", parentData: data, parentDataProperty: "commit", rootData, dynamicAnchors })) {
                      vErrors = vErrors === null ? validate24.errors : vErrors.concat(validate24.errors);
                      errors = vErrors.length;
                    }
                    var valid12 = _errs35 === errors;
                  } else {
                    var valid12 = true;
                  }
                  if (valid12) {
                    if (data.migration !== void 0) {
                      const _errs36 = errors;
                      if (typeof data.migration !== "boolean") {
                        const err23 = { instancePath: instancePath + "/migration", schemaPath: "#/oneOf/0/properties/migration/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                        if (vErrors === null) {
                          vErrors = [err23];
                        } else {
                          vErrors.push(err23);
                        }
                        errors++;
                      }
                      var valid12 = _errs36 === errors;
                    } else {
                      var valid12 = true;
                    }
                    if (valid12) {
                      if (data.rehearsal !== void 0) {
                        const _errs38 = errors;
                        if (!validate33(data.rehearsal, { instancePath: instancePath + "/rehearsal", parentData: data, parentDataProperty: "rehearsal", rootData, dynamicAnchors })) {
                          vErrors = vErrors === null ? validate33.errors : vErrors.concat(validate33.errors);
                          errors = vErrors.length;
                        }
                        var valid12 = _errs38 === errors;
                      } else {
                        var valid12 = true;
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    } else {
      const err24 = { instancePath, schemaPath: "#/oneOf/0/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err24];
      } else {
        vErrors.push(err24);
      }
      errors++;
    }
  }
  var _valid0 = _errs1 === errors;
  if (_valid0) {
    valid0 = true;
    passing0 = 0;
    var props2 = true;
  }
  const _errs39 = errors;
  if (errors === _errs39) {
    if (data && typeof data == "object" && !Array.isArray(data)) {
      let missing3;
      if (data.action === void 0 && (missing3 = "action") || data.status === void 0 && (missing3 = "status") || data.evidence === void 0 && (missing3 = "evidence")) {
        const err25 = { instancePath, schemaPath: "#/oneOf/1/required", keyword: "required", params: { missingProperty: missing3 }, message: "must have required property '" + missing3 + "'" };
        if (vErrors === null) {
          vErrors = [err25];
        } else {
          vErrors.push(err25);
        }
        errors++;
      } else {
        const _errs41 = errors;
        for (const key1 in data) {
          if (!(key1 === "action" || key1 === "status" || key1 === "location" || key1 === "evidence")) {
            const err26 = { instancePath, schemaPath: "#/oneOf/1/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key1 }, message: "must NOT have additional properties" };
            if (vErrors === null) {
              vErrors = [err26];
            } else {
              vErrors.push(err26);
            }
            errors++;
            break;
          }
        }
        if (_errs41 === errors) {
          if (data.action !== void 0) {
            const _errs42 = errors;
            if ("logs" !== data.action) {
              const err27 = { instancePath: instancePath + "/action", schemaPath: "#/oneOf/1/properties/action/const", keyword: "const", params: { allowedValue: "logs" }, message: "must be equal to constant" };
              if (vErrors === null) {
                vErrors = [err27];
              } else {
                vErrors.push(err27);
              }
              errors++;
            }
            var valid19 = _errs42 === errors;
          } else {
            var valid19 = true;
          }
          if (valid19) {
            if (data.status !== void 0) {
              let data16 = data.status;
              const _errs43 = errors;
              if (!(data16 === "passed" || data16 === "failed" || data16 === "could-not-check")) {
                const err28 = { instancePath: instancePath + "/status", schemaPath: "#/oneOf/1/properties/status/enum", keyword: "enum", params: { allowedValues: schema42.oneOf[1].properties.status.enum }, message: "must be equal to one of the allowed values" };
                if (vErrors === null) {
                  vErrors = [err28];
                } else {
                  vErrors.push(err28);
                }
                errors++;
              }
              var valid19 = _errs43 === errors;
            } else {
              var valid19 = true;
            }
            if (valid19) {
              if (data.location !== void 0) {
                let data17 = data.location;
                const _errs44 = errors;
                const _errs45 = errors;
                const _errs48 = errors;
                const _errs49 = errors;
                if (typeof data17 === "string") {
                  if (!pattern18.test(data17)) {
                    const err29 = {};
                    if (vErrors === null) {
                      vErrors = [err29];
                    } else {
                      vErrors.push(err29);
                    }
                    errors++;
                  }
                }
                var valid22 = _errs49 === errors;
                if (valid22) {
                  const err30 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/allOf/0/not", keyword: "not", params: {}, message: "must NOT be valid" };
                  if (vErrors === null) {
                    vErrors = [err30];
                  } else {
                    vErrors.push(err30);
                  }
                  errors++;
                } else {
                  errors = _errs48;
                  if (vErrors !== null) {
                    if (_errs48) {
                      vErrors.length = _errs48;
                    } else {
                      vErrors = null;
                    }
                  }
                }
                if (errors === _errs45) {
                  if (typeof data17 === "string") {
                    if (func1(data17) > 512) {
                      const err31 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/maxLength", keyword: "maxLength", params: { limit: 512 }, message: "must NOT have more than 512 characters" };
                      if (vErrors === null) {
                        vErrors = [err31];
                      } else {
                        vErrors.push(err31);
                      }
                      errors++;
                    } else {
                      if (!pattern19.test(data17)) {
                        const err32 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/pattern", keyword: "pattern", params: { pattern: "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$" }, message: 'must match pattern "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$"' };
                        if (vErrors === null) {
                          vErrors = [err32];
                        } else {
                          vErrors.push(err32);
                        }
                        errors++;
                      }
                    }
                  } else {
                    const err33 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                    if (vErrors === null) {
                      vErrors = [err33];
                    } else {
                      vErrors.push(err33);
                    }
                    errors++;
                  }
                }
                var valid19 = _errs44 === errors;
              } else {
                var valid19 = true;
              }
              if (valid19) {
                if (data.evidence !== void 0) {
                  let data18 = data.evidence;
                  const _errs50 = errors;
                  const _errs51 = errors;
                  const _errs54 = errors;
                  const _errs55 = errors;
                  if (typeof data18 === "string") {
                    if (!pattern18.test(data18)) {
                      const err34 = {};
                      if (vErrors === null) {
                        vErrors = [err34];
                      } else {
                        vErrors.push(err34);
                      }
                      errors++;
                    }
                  }
                  var valid25 = _errs55 === errors;
                  if (valid25) {
                    const err35 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/allOf/0/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err35];
                    } else {
                      vErrors.push(err35);
                    }
                    errors++;
                  } else {
                    errors = _errs54;
                    if (vErrors !== null) {
                      if (_errs54) {
                        vErrors.length = _errs54;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (errors === _errs51) {
                    if (typeof data18 === "string") {
                      if (func1(data18) > 512) {
                        const err36 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/maxLength", keyword: "maxLength", params: { limit: 512 }, message: "must NOT have more than 512 characters" };
                        if (vErrors === null) {
                          vErrors = [err36];
                        } else {
                          vErrors.push(err36);
                        }
                        errors++;
                      } else {
                        if (!pattern19.test(data18)) {
                          const err37 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/pattern", keyword: "pattern", params: { pattern: "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$" }, message: 'must match pattern "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$"' };
                          if (vErrors === null) {
                            vErrors = [err37];
                          } else {
                            vErrors.push(err37);
                          }
                          errors++;
                        }
                      }
                    } else {
                      const err38 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err38];
                      } else {
                        vErrors.push(err38);
                      }
                      errors++;
                    }
                  }
                  var valid19 = _errs50 === errors;
                } else {
                  var valid19 = true;
                }
              }
            }
          }
        }
      }
    } else {
      const err39 = { instancePath, schemaPath: "#/oneOf/1/type", keyword: "type", params: { type: "object" }, message: "must be object" };
      if (vErrors === null) {
        vErrors = [err39];
      } else {
        vErrors.push(err39);
      }
      errors++;
    }
  }
  var _valid0 = _errs39 === errors;
  if (_valid0 && valid0) {
    valid0 = false;
    passing0 = [passing0, 1];
  } else {
    if (_valid0) {
      valid0 = true;
      passing0 = 1;
      if (props2 !== true) {
        props2 = true;
      }
    }
    const _errs56 = errors;
    if (errors === _errs56) {
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing4;
        if (data.action === void 0 && (missing4 = "action") || data.status === void 0 && (missing4 = "status") || data.evidence === void 0 && (missing4 = "evidence") || data.running_commit === void 0 && (missing4 = "running_commit")) {
          const err40 = { instancePath, schemaPath: "#/oneOf/2/required", keyword: "required", params: { missingProperty: missing4 }, message: "must have required property '" + missing4 + "'" };
          if (vErrors === null) {
            vErrors = [err40];
          } else {
            vErrors.push(err40);
          }
          errors++;
        } else {
          const _errs58 = errors;
          for (const key2 in data) {
            if (!(key2 === "action" || key2 === "status" || key2 === "location" || key2 === "evidence" || key2 === "running_commit")) {
              const err41 = { instancePath, schemaPath: "#/oneOf/2/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key2 }, message: "must NOT have additional properties" };
              if (vErrors === null) {
                vErrors = [err41];
              } else {
                vErrors.push(err41);
              }
              errors++;
              break;
            }
          }
          if (_errs58 === errors) {
            if (data.action !== void 0) {
              const _errs59 = errors;
              if ("health" !== data.action) {
                const err42 = { instancePath: instancePath + "/action", schemaPath: "#/oneOf/2/properties/action/const", keyword: "const", params: { allowedValue: "health" }, message: "must be equal to constant" };
                if (vErrors === null) {
                  vErrors = [err42];
                } else {
                  vErrors.push(err42);
                }
                errors++;
              }
              var valid26 = _errs59 === errors;
            } else {
              var valid26 = true;
            }
            if (valid26) {
              if (data.status !== void 0) {
                let data20 = data.status;
                const _errs60 = errors;
                if (!(data20 === "passed" || data20 === "failed" || data20 === "could-not-check")) {
                  const err43 = { instancePath: instancePath + "/status", schemaPath: "#/oneOf/2/properties/status/enum", keyword: "enum", params: { allowedValues: schema42.oneOf[2].properties.status.enum }, message: "must be equal to one of the allowed values" };
                  if (vErrors === null) {
                    vErrors = [err43];
                  } else {
                    vErrors.push(err43);
                  }
                  errors++;
                }
                var valid26 = _errs60 === errors;
              } else {
                var valid26 = true;
              }
              if (valid26) {
                if (data.location !== void 0) {
                  let data21 = data.location;
                  const _errs61 = errors;
                  const _errs62 = errors;
                  const _errs65 = errors;
                  const _errs66 = errors;
                  if (typeof data21 === "string") {
                    if (!pattern18.test(data21)) {
                      const err44 = {};
                      if (vErrors === null) {
                        vErrors = [err44];
                      } else {
                        vErrors.push(err44);
                      }
                      errors++;
                    }
                  }
                  var valid29 = _errs66 === errors;
                  if (valid29) {
                    const err45 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/allOf/0/not", keyword: "not", params: {}, message: "must NOT be valid" };
                    if (vErrors === null) {
                      vErrors = [err45];
                    } else {
                      vErrors.push(err45);
                    }
                    errors++;
                  } else {
                    errors = _errs65;
                    if (vErrors !== null) {
                      if (_errs65) {
                        vErrors.length = _errs65;
                      } else {
                        vErrors = null;
                      }
                    }
                  }
                  if (errors === _errs62) {
                    if (typeof data21 === "string") {
                      if (func1(data21) > 512) {
                        const err46 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/maxLength", keyword: "maxLength", params: { limit: 512 }, message: "must NOT have more than 512 characters" };
                        if (vErrors === null) {
                          vErrors = [err46];
                        } else {
                          vErrors.push(err46);
                        }
                        errors++;
                      } else {
                        if (!pattern19.test(data21)) {
                          const err47 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/pattern", keyword: "pattern", params: { pattern: "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$" }, message: 'must match pattern "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$"' };
                          if (vErrors === null) {
                            vErrors = [err47];
                          } else {
                            vErrors.push(err47);
                          }
                          errors++;
                        }
                      }
                    } else {
                      const err48 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                      if (vErrors === null) {
                        vErrors = [err48];
                      } else {
                        vErrors.push(err48);
                      }
                      errors++;
                    }
                  }
                  var valid26 = _errs61 === errors;
                } else {
                  var valid26 = true;
                }
                if (valid26) {
                  if (data.evidence !== void 0) {
                    let data22 = data.evidence;
                    const _errs67 = errors;
                    const _errs68 = errors;
                    const _errs71 = errors;
                    const _errs72 = errors;
                    if (typeof data22 === "string") {
                      if (!pattern18.test(data22)) {
                        const err49 = {};
                        if (vErrors === null) {
                          vErrors = [err49];
                        } else {
                          vErrors.push(err49);
                        }
                        errors++;
                      }
                    }
                    var valid32 = _errs72 === errors;
                    if (valid32) {
                      const err50 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/allOf/0/not", keyword: "not", params: {}, message: "must NOT be valid" };
                      if (vErrors === null) {
                        vErrors = [err50];
                      } else {
                        vErrors.push(err50);
                      }
                      errors++;
                    } else {
                      errors = _errs71;
                      if (vErrors !== null) {
                        if (_errs71) {
                          vErrors.length = _errs71;
                        } else {
                          vErrors = null;
                        }
                      }
                    }
                    if (errors === _errs68) {
                      if (typeof data22 === "string") {
                        if (func1(data22) > 512) {
                          const err51 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/maxLength", keyword: "maxLength", params: { limit: 512 }, message: "must NOT have more than 512 characters" };
                          if (vErrors === null) {
                            vErrors = [err51];
                          } else {
                            vErrors.push(err51);
                          }
                          errors++;
                        } else {
                          if (!pattern19.test(data22)) {
                            const err52 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/pattern", keyword: "pattern", params: { pattern: "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$" }, message: 'must match pattern "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$"' };
                            if (vErrors === null) {
                              vErrors = [err52];
                            } else {
                              vErrors.push(err52);
                            }
                            errors++;
                          }
                        }
                      } else {
                        const err53 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        if (vErrors === null) {
                          vErrors = [err53];
                        } else {
                          vErrors.push(err53);
                        }
                        errors++;
                      }
                    }
                    var valid26 = _errs67 === errors;
                  } else {
                    var valid26 = true;
                  }
                  if (valid26) {
                    if (data.running_commit !== void 0) {
                      let data23 = data.running_commit;
                      const _errs73 = errors;
                      const _errs74 = errors;
                      let valid33 = false;
                      const _errs75 = errors;
                      if (!validate24(data23, { instancePath: instancePath + "/running_commit", parentData: data, parentDataProperty: "running_commit", rootData, dynamicAnchors })) {
                        vErrors = vErrors === null ? validate24.errors : vErrors.concat(validate24.errors);
                        errors = vErrors.length;
                      }
                      var _valid3 = _errs75 === errors;
                      valid33 = valid33 || _valid3;
                      const _errs76 = errors;
                      if (data23 !== null) {
                        const err54 = { instancePath: instancePath + "/running_commit", schemaPath: "#/oneOf/2/properties/running_commit/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                        if (vErrors === null) {
                          vErrors = [err54];
                        } else {
                          vErrors.push(err54);
                        }
                        errors++;
                      }
                      var _valid3 = _errs76 === errors;
                      valid33 = valid33 || _valid3;
                      if (!valid33) {
                        const err55 = { instancePath: instancePath + "/running_commit", schemaPath: "#/oneOf/2/properties/running_commit/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                        if (vErrors === null) {
                          vErrors = [err55];
                        } else {
                          vErrors.push(err55);
                        }
                        errors++;
                      } else {
                        errors = _errs74;
                        if (vErrors !== null) {
                          if (_errs74) {
                            vErrors.length = _errs74;
                          } else {
                            vErrors = null;
                          }
                        }
                      }
                      var valid26 = _errs73 === errors;
                    } else {
                      var valid26 = true;
                    }
                  }
                }
              }
            }
          }
        }
      } else {
        const err56 = { instancePath, schemaPath: "#/oneOf/2/type", keyword: "type", params: { type: "object" }, message: "must be object" };
        if (vErrors === null) {
          vErrors = [err56];
        } else {
          vErrors.push(err56);
        }
        errors++;
      }
    }
    var _valid0 = _errs56 === errors;
    if (_valid0 && valid0) {
      valid0 = false;
      passing0 = [passing0, 2];
    } else {
      if (_valid0) {
        valid0 = true;
        passing0 = 2;
        if (props2 !== true) {
          props2 = true;
        }
      }
      const _errs78 = errors;
      const _errs80 = errors;
      const _errs81 = errors;
      let valid35 = true;
      const _errs82 = errors;
      if (data && typeof data == "object" && !Array.isArray(data)) {
        let missing5;
        if (data.migration === void 0 && (missing5 = "migration")) {
          const err57 = {};
          if (vErrors === null) {
            vErrors = [err57];
          } else {
            vErrors.push(err57);
          }
          errors++;
        } else {
          if (data.migration !== void 0) {
            if (true !== data.migration) {
              const err58 = {};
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
      var _valid4 = _errs82 === errors;
      errors = _errs81;
      if (vErrors !== null) {
        if (_errs81) {
          vErrors.length = _errs81;
        } else {
          vErrors = null;
        }
      }
      let ifClause1;
      if (_valid4) {
        const _errs84 = errors;
        if (data && typeof data == "object" && !Array.isArray(data)) {
          if (data.rehearsal !== void 0) {
            let data25 = data.rehearsal;
            if (data25 && typeof data25 == "object" && !Array.isArray(data25)) {
              if (data25.status !== void 0) {
                let data26 = data25.status;
                if (!(data26 === "passed" || data26 === "failed" || data26 === "could-not-check")) {
                  const err59 = { instancePath: instancePath + "/rehearsal/status", schemaPath: "#/oneOf/3/allOf/0/then/properties/rehearsal/properties/status/enum", keyword: "enum", params: { allowedValues: schema42.oneOf[3].allOf[0].then.properties.rehearsal.properties.status.enum }, message: "must be equal to one of the allowed values" };
                  if (vErrors === null) {
                    vErrors = [err59];
                  } else {
                    vErrors.push(err59);
                  }
                  errors++;
                }
              }
            }
          }
        }
        var _valid4 = _errs84 === errors;
        valid35 = _valid4;
        if (valid35) {
          var props3 = {};
          props3.rehearsal = true;
          props3.migration = true;
        }
        ifClause1 = "then";
      } else {
        const _errs87 = errors;
        if (data && typeof data == "object" && !Array.isArray(data)) {
          if (data.rehearsal !== void 0) {
            let data27 = data.rehearsal;
            if (data27 && typeof data27 == "object" && !Array.isArray(data27)) {
              if (data27.status !== void 0) {
                if ("not-needed" !== data27.status) {
                  const err60 = { instancePath: instancePath + "/rehearsal/status", schemaPath: "#/oneOf/3/allOf/0/else/properties/rehearsal/properties/status/const", keyword: "const", params: { allowedValue: "not-needed" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err60];
                  } else {
                    vErrors.push(err60);
                  }
                  errors++;
                }
              }
            }
          }
        }
        var _valid4 = _errs87 === errors;
        valid35 = _valid4;
        if (valid35) {
          if (props3 !== true) {
            props3 = props3 || {};
            props3.rehearsal = true;
          }
        }
        ifClause1 = "else";
      }
      if (!valid35) {
        const err61 = { instancePath, schemaPath: "#/oneOf/3/allOf/0/if", keyword: "if", params: { failingKeyword: ifClause1 }, message: 'must match "' + ifClause1 + '" schema' };
        if (vErrors === null) {
          vErrors = [err61];
        } else {
          vErrors.push(err61);
        }
        errors++;
      }
      var valid34 = _errs80 === errors;
      if (valid34) {
        const _errs90 = errors;
        const _errs91 = errors;
        let valid41 = true;
        const _errs92 = errors;
        if (data && typeof data == "object" && !Array.isArray(data)) {
          let missing6;
          if (data.status === void 0 && (missing6 = "status")) {
            const err62 = {};
            if (vErrors === null) {
              vErrors = [err62];
            } else {
              vErrors.push(err62);
            }
            errors++;
          } else {
            if (data.status !== void 0) {
              if ("held" !== data.status) {
                const err63 = {};
                if (vErrors === null) {
                  vErrors = [err63];
                } else {
                  vErrors.push(err63);
                }
                errors++;
              }
            }
          }
        }
        var _valid5 = _errs92 === errors;
        errors = _errs91;
        if (vErrors !== null) {
          if (_errs91) {
            vErrors.length = _errs91;
          } else {
            vErrors = null;
          }
        }
        let ifClause2;
        if (_valid5) {
          const _errs94 = errors;
          if (data && typeof data == "object" && !Array.isArray(data)) {
            let missing7;
            if (data.reason === void 0 && (missing7 = "reason")) {
              const err64 = { instancePath, schemaPath: "#/oneOf/3/allOf/1/then/required", keyword: "required", params: { missingProperty: missing7 }, message: "must have required property '" + missing7 + "'" };
              if (vErrors === null) {
                vErrors = [err64];
              } else {
                vErrors.push(err64);
              }
              errors++;
            }
          }
          var _valid5 = _errs94 === errors;
          valid41 = _valid5;
          ifClause2 = "then";
        } else {
          const _errs95 = errors;
          if (data && typeof data == "object" && !Array.isArray(data)) {
            if (data.reason !== void 0) {
              const err65 = { instancePath: instancePath + "/reason", schemaPath: "#/oneOf/3/allOf/1/else/properties/reason/false schema", keyword: "false schema", params: {}, message: "boolean schema is false" };
              if (vErrors === null) {
                vErrors = [err65];
              } else {
                vErrors.push(err65);
              }
              errors++;
            }
          }
          var _valid5 = _errs95 === errors;
          valid41 = _valid5;
          if (valid41) {
            var props4 = {};
            props4.reason = true;
            props4.status = true;
          }
          ifClause2 = "else";
        }
        if (!valid41) {
          const err66 = { instancePath, schemaPath: "#/oneOf/3/allOf/1/if", keyword: "if", params: { failingKeyword: ifClause2 }, message: 'must match "' + ifClause2 + '" schema' };
          if (vErrors === null) {
            vErrors = [err66];
          } else {
            vErrors.push(err66);
          }
          errors++;
        }
        var valid34 = _errs90 === errors;
        if (valid34) {
          if (props3 !== true && props4 !== void 0) {
            if (props4 === true) {
              props3 = true;
            } else {
              props3 = props3 || {};
              Object.assign(props3, props4);
            }
          }
          const _errs96 = errors;
          const _errs97 = errors;
          let valid44 = true;
          const _errs98 = errors;
          if (data && typeof data == "object" && !Array.isArray(data)) {
            let missing8;
            if (data.status === void 0 && (missing8 = "status")) {
              const err67 = {};
              if (vErrors === null) {
                vErrors = [err67];
              } else {
                vErrors.push(err67);
              }
              errors++;
            } else {
              if (data.status !== void 0) {
                if ("passed" !== data.status) {
                  const err68 = {};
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
          var _valid6 = _errs98 === errors;
          errors = _errs97;
          if (vErrors !== null) {
            if (_errs97) {
              vErrors.length = _errs97;
            } else {
              vErrors = null;
            }
          }
          if (_valid6) {
            const _errs100 = errors;
            if (data && typeof data == "object" && !Array.isArray(data)) {
              if (data.rehearsal !== void 0) {
                let data32 = data.rehearsal;
                if (data32 && typeof data32 == "object" && !Array.isArray(data32)) {
                  if (data32.status !== void 0) {
                    let data33 = data32.status;
                    if (!(data33 === "passed" || data33 === "not-needed")) {
                      const err69 = { instancePath: instancePath + "/rehearsal/status", schemaPath: "#/oneOf/3/allOf/2/then/properties/rehearsal/properties/status/enum", keyword: "enum", params: { allowedValues: schema42.oneOf[3].allOf[2].then.properties.rehearsal.properties.status.enum }, message: "must be equal to one of the allowed values" };
                      if (vErrors === null) {
                        vErrors = [err69];
                      } else {
                        vErrors.push(err69);
                      }
                      errors++;
                    }
                  }
                }
              }
            }
            var _valid6 = _errs100 === errors;
            valid44 = _valid6;
            if (valid44) {
              var props5 = {};
              props5.rehearsal = true;
              props5.status = true;
            }
          }
          if (!valid44) {
            const err70 = { instancePath, schemaPath: "#/oneOf/3/allOf/2/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
            if (vErrors === null) {
              vErrors = [err70];
            } else {
              vErrors.push(err70);
            }
            errors++;
          }
          var valid34 = _errs96 === errors;
          if (valid34) {
            if (props3 !== true && props5 !== void 0) {
              if (props5 === true) {
                props3 = true;
              } else {
                props3 = props3 || {};
                Object.assign(props3, props5);
              }
            }
            const _errs103 = errors;
            const _errs104 = errors;
            let valid48 = true;
            const _errs105 = errors;
            if (data && typeof data == "object" && !Array.isArray(data)) {
              let missing9;
              if (data.reason === void 0 && (missing9 = "reason")) {
                const err71 = {};
                if (vErrors === null) {
                  vErrors = [err71];
                } else {
                  vErrors.push(err71);
                }
                errors++;
              } else {
                if (data.reason !== void 0) {
                  if ("rehearsal-failed" !== data.reason) {
                    const err72 = {};
                    if (vErrors === null) {
                      vErrors = [err72];
                    } else {
                      vErrors.push(err72);
                    }
                    errors++;
                  }
                }
              }
            }
            var _valid7 = _errs105 === errors;
            errors = _errs104;
            if (vErrors !== null) {
              if (_errs104) {
                vErrors.length = _errs104;
              } else {
                vErrors = null;
              }
            }
            if (_valid7) {
              const _errs107 = errors;
              if (data && typeof data == "object" && !Array.isArray(data)) {
                if (data.rehearsal !== void 0) {
                  let data35 = data.rehearsal;
                  if (data35 && typeof data35 == "object" && !Array.isArray(data35)) {
                    if (data35.status !== void 0) {
                      if ("failed" !== data35.status) {
                        const err73 = { instancePath: instancePath + "/rehearsal/status", schemaPath: "#/oneOf/3/allOf/3/then/properties/rehearsal/properties/status/const", keyword: "const", params: { allowedValue: "failed" }, message: "must be equal to constant" };
                        if (vErrors === null) {
                          vErrors = [err73];
                        } else {
                          vErrors.push(err73);
                        }
                        errors++;
                      }
                    }
                  }
                }
              }
              var _valid7 = _errs107 === errors;
              valid48 = _valid7;
              if (valid48) {
                var props6 = {};
                props6.rehearsal = true;
                props6.reason = true;
              }
            }
            if (!valid48) {
              const err74 = { instancePath, schemaPath: "#/oneOf/3/allOf/3/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
              if (vErrors === null) {
                vErrors = [err74];
              } else {
                vErrors.push(err74);
              }
              errors++;
            }
            var valid34 = _errs103 === errors;
            if (valid34) {
              if (props3 !== true && props6 !== void 0) {
                if (props6 === true) {
                  props3 = true;
                } else {
                  props3 = props3 || {};
                  Object.assign(props3, props6);
                }
              }
              const _errs110 = errors;
              const _errs111 = errors;
              let valid52 = true;
              const _errs112 = errors;
              if (data && typeof data == "object" && !Array.isArray(data)) {
                let missing10;
                if (data.reason === void 0 && (missing10 = "reason")) {
                  const err75 = {};
                  if (vErrors === null) {
                    vErrors = [err75];
                  } else {
                    vErrors.push(err75);
                  }
                  errors++;
                } else {
                  if (data.reason !== void 0) {
                    if ("rehearsal-could-not-check" !== data.reason) {
                      const err76 = {};
                      if (vErrors === null) {
                        vErrors = [err76];
                      } else {
                        vErrors.push(err76);
                      }
                      errors++;
                    }
                  }
                }
              }
              var _valid8 = _errs112 === errors;
              errors = _errs111;
              if (vErrors !== null) {
                if (_errs111) {
                  vErrors.length = _errs111;
                } else {
                  vErrors = null;
                }
              }
              if (_valid8) {
                const _errs114 = errors;
                if (data && typeof data == "object" && !Array.isArray(data)) {
                  if (data.rehearsal !== void 0) {
                    let data38 = data.rehearsal;
                    if (data38 && typeof data38 == "object" && !Array.isArray(data38)) {
                      if (data38.status !== void 0) {
                        if ("could-not-check" !== data38.status) {
                          const err77 = { instancePath: instancePath + "/rehearsal/status", schemaPath: "#/oneOf/3/allOf/4/then/properties/rehearsal/properties/status/const", keyword: "const", params: { allowedValue: "could-not-check" }, message: "must be equal to constant" };
                          if (vErrors === null) {
                            vErrors = [err77];
                          } else {
                            vErrors.push(err77);
                          }
                          errors++;
                        }
                      }
                    }
                  }
                }
                var _valid8 = _errs114 === errors;
                valid52 = _valid8;
                if (valid52) {
                  var props7 = {};
                  props7.rehearsal = true;
                  props7.reason = true;
                }
              }
              if (!valid52) {
                const err78 = { instancePath, schemaPath: "#/oneOf/3/allOf/4/if", keyword: "if", params: { failingKeyword: "then" }, message: 'must match "then" schema' };
                if (vErrors === null) {
                  vErrors = [err78];
                } else {
                  vErrors.push(err78);
                }
                errors++;
              }
              var valid34 = _errs110 === errors;
              if (valid34) {
                if (props3 !== true && props7 !== void 0) {
                  if (props7 === true) {
                    props3 = true;
                  } else {
                    props3 = props3 || {};
                    Object.assign(props3, props7);
                  }
                }
              }
            }
          }
        }
      }
      if (errors === _errs78) {
        if (data && typeof data == "object" && !Array.isArray(data)) {
          let missing11;
          if (data.action === void 0 && (missing11 = "action") || data.status === void 0 && (missing11 = "status") || data.evidence === void 0 && (missing11 = "evidence") || data.commit === void 0 && (missing11 = "commit") || data.migration === void 0 && (missing11 = "migration") || data.running_commit === void 0 && (missing11 = "running_commit") || data.rehearsal === void 0 && (missing11 = "rehearsal")) {
            const err79 = { instancePath, schemaPath: "#/oneOf/3/required", keyword: "required", params: { missingProperty: missing11 }, message: "must have required property '" + missing11 + "'" };
            if (vErrors === null) {
              vErrors = [err79];
            } else {
              vErrors.push(err79);
            }
            errors++;
          } else {
            const _errs117 = errors;
            for (const key3 in data) {
              if (!func10.call(schema42.oneOf[3].properties, key3)) {
                const err80 = { instancePath, schemaPath: "#/oneOf/3/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: key3 }, message: "must NOT have additional properties" };
                if (vErrors === null) {
                  vErrors = [err80];
                } else {
                  vErrors.push(err80);
                }
                errors++;
                break;
              }
            }
            if (_errs117 === errors) {
              if (data.action !== void 0) {
                const _errs118 = errors;
                if ("release" !== data.action) {
                  const err81 = { instancePath: instancePath + "/action", schemaPath: "#/oneOf/3/properties/action/const", keyword: "const", params: { allowedValue: "release" }, message: "must be equal to constant" };
                  if (vErrors === null) {
                    vErrors = [err81];
                  } else {
                    vErrors.push(err81);
                  }
                  errors++;
                }
                var valid56 = _errs118 === errors;
              } else {
                var valid56 = true;
              }
              if (valid56) {
                if (data.status !== void 0) {
                  let data41 = data.status;
                  const _errs119 = errors;
                  if (!(data41 === "passed" || data41 === "failed" || data41 === "could-not-check" || data41 === "held")) {
                    const err82 = { instancePath: instancePath + "/status", schemaPath: "#/oneOf/3/properties/status/enum", keyword: "enum", params: { allowedValues: schema42.oneOf[3].properties.status.enum }, message: "must be equal to one of the allowed values" };
                    if (vErrors === null) {
                      vErrors = [err82];
                    } else {
                      vErrors.push(err82);
                    }
                    errors++;
                  }
                  var valid56 = _errs119 === errors;
                } else {
                  var valid56 = true;
                }
                if (valid56) {
                  if (data.location !== void 0) {
                    let data42 = data.location;
                    const _errs120 = errors;
                    const _errs121 = errors;
                    const _errs124 = errors;
                    const _errs125 = errors;
                    if (typeof data42 === "string") {
                      if (!pattern18.test(data42)) {
                        const err83 = {};
                        if (vErrors === null) {
                          vErrors = [err83];
                        } else {
                          vErrors.push(err83);
                        }
                        errors++;
                      }
                    }
                    var valid59 = _errs125 === errors;
                    if (valid59) {
                      const err84 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/allOf/0/not", keyword: "not", params: {}, message: "must NOT be valid" };
                      if (vErrors === null) {
                        vErrors = [err84];
                      } else {
                        vErrors.push(err84);
                      }
                      errors++;
                    } else {
                      errors = _errs124;
                      if (vErrors !== null) {
                        if (_errs124) {
                          vErrors.length = _errs124;
                        } else {
                          vErrors = null;
                        }
                      }
                    }
                    if (errors === _errs121) {
                      if (typeof data42 === "string") {
                        if (func1(data42) > 512) {
                          const err85 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/maxLength", keyword: "maxLength", params: { limit: 512 }, message: "must NOT have more than 512 characters" };
                          if (vErrors === null) {
                            vErrors = [err85];
                          } else {
                            vErrors.push(err85);
                          }
                          errors++;
                        } else {
                          if (!pattern19.test(data42)) {
                            const err86 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/pattern", keyword: "pattern", params: { pattern: "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$" }, message: 'must match pattern "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$"' };
                            if (vErrors === null) {
                              vErrors = [err86];
                            } else {
                              vErrors.push(err86);
                            }
                            errors++;
                          }
                        }
                      } else {
                        const err87 = { instancePath: instancePath + "/location", schemaPath: "#/$defs/reference/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                        if (vErrors === null) {
                          vErrors = [err87];
                        } else {
                          vErrors.push(err87);
                        }
                        errors++;
                      }
                    }
                    var valid56 = _errs120 === errors;
                  } else {
                    var valid56 = true;
                  }
                  if (valid56) {
                    if (data.evidence !== void 0) {
                      let data43 = data.evidence;
                      const _errs126 = errors;
                      const _errs127 = errors;
                      const _errs130 = errors;
                      const _errs131 = errors;
                      if (typeof data43 === "string") {
                        if (!pattern18.test(data43)) {
                          const err88 = {};
                          if (vErrors === null) {
                            vErrors = [err88];
                          } else {
                            vErrors.push(err88);
                          }
                          errors++;
                        }
                      }
                      var valid62 = _errs131 === errors;
                      if (valid62) {
                        const err89 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/allOf/0/not", keyword: "not", params: {}, message: "must NOT be valid" };
                        if (vErrors === null) {
                          vErrors = [err89];
                        } else {
                          vErrors.push(err89);
                        }
                        errors++;
                      } else {
                        errors = _errs130;
                        if (vErrors !== null) {
                          if (_errs130) {
                            vErrors.length = _errs130;
                          } else {
                            vErrors = null;
                          }
                        }
                      }
                      if (errors === _errs127) {
                        if (typeof data43 === "string") {
                          if (func1(data43) > 512) {
                            const err90 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/maxLength", keyword: "maxLength", params: { limit: 512 }, message: "must NOT have more than 512 characters" };
                            if (vErrors === null) {
                              vErrors = [err90];
                            } else {
                              vErrors.push(err90);
                            }
                            errors++;
                          } else {
                            if (!pattern19.test(data43)) {
                              const err91 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/pattern", keyword: "pattern", params: { pattern: "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$" }, message: 'must match pattern "^(?!.*(?:^|/)\\.\\.(?:/|$))(?:https://[a-zA-Z0-9.-]+(?::[0-9]{1,5})?(?:/[A-Za-z0-9_.-]+)*/?|[A-Za-z0-9_.-]+(?:/[A-Za-z0-9_.-]+)*)$"' };
                              if (vErrors === null) {
                                vErrors = [err91];
                              } else {
                                vErrors.push(err91);
                              }
                              errors++;
                            }
                          }
                        } else {
                          const err92 = { instancePath: instancePath + "/evidence", schemaPath: "#/$defs/reference/type", keyword: "type", params: { type: "string" }, message: "must be string" };
                          if (vErrors === null) {
                            vErrors = [err92];
                          } else {
                            vErrors.push(err92);
                          }
                          errors++;
                        }
                      }
                      var valid56 = _errs126 === errors;
                    } else {
                      var valid56 = true;
                    }
                    if (valid56) {
                      if (data.commit !== void 0) {
                        const _errs132 = errors;
                        if (!validate24(data.commit, { instancePath: instancePath + "/commit", parentData: data, parentDataProperty: "commit", rootData, dynamicAnchors })) {
                          vErrors = vErrors === null ? validate24.errors : vErrors.concat(validate24.errors);
                          errors = vErrors.length;
                        }
                        var valid56 = _errs132 === errors;
                      } else {
                        var valid56 = true;
                      }
                      if (valid56) {
                        if (data.migration !== void 0) {
                          const _errs133 = errors;
                          if (typeof data.migration !== "boolean") {
                            const err93 = { instancePath: instancePath + "/migration", schemaPath: "#/oneOf/3/properties/migration/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" };
                            if (vErrors === null) {
                              vErrors = [err93];
                            } else {
                              vErrors.push(err93);
                            }
                            errors++;
                          }
                          var valid56 = _errs133 === errors;
                        } else {
                          var valid56 = true;
                        }
                        if (valid56) {
                          if (data.rehearsal !== void 0) {
                            const _errs135 = errors;
                            if (!validate33(data.rehearsal, { instancePath: instancePath + "/rehearsal", parentData: data, parentDataProperty: "rehearsal", rootData, dynamicAnchors })) {
                              vErrors = vErrors === null ? validate33.errors : vErrors.concat(validate33.errors);
                              errors = vErrors.length;
                            }
                            var valid56 = _errs135 === errors;
                          } else {
                            var valid56 = true;
                          }
                          if (valid56) {
                            if (data.running_commit !== void 0) {
                              let data47 = data.running_commit;
                              const _errs136 = errors;
                              const _errs137 = errors;
                              let valid63 = false;
                              const _errs138 = errors;
                              if (!validate24(data47, { instancePath: instancePath + "/running_commit", parentData: data, parentDataProperty: "running_commit", rootData, dynamicAnchors })) {
                                vErrors = vErrors === null ? validate24.errors : vErrors.concat(validate24.errors);
                                errors = vErrors.length;
                              }
                              var _valid9 = _errs138 === errors;
                              valid63 = valid63 || _valid9;
                              const _errs139 = errors;
                              if (data47 !== null) {
                                const err94 = { instancePath: instancePath + "/running_commit", schemaPath: "#/oneOf/3/properties/running_commit/anyOf/1/type", keyword: "type", params: { type: "null" }, message: "must be null" };
                                if (vErrors === null) {
                                  vErrors = [err94];
                                } else {
                                  vErrors.push(err94);
                                }
                                errors++;
                              }
                              var _valid9 = _errs139 === errors;
                              valid63 = valid63 || _valid9;
                              if (!valid63) {
                                const err95 = { instancePath: instancePath + "/running_commit", schemaPath: "#/oneOf/3/properties/running_commit/anyOf", keyword: "anyOf", params: {}, message: "must match a schema in anyOf" };
                                if (vErrors === null) {
                                  vErrors = [err95];
                                } else {
                                  vErrors.push(err95);
                                }
                                errors++;
                              } else {
                                errors = _errs137;
                                if (vErrors !== null) {
                                  if (_errs137) {
                                    vErrors.length = _errs137;
                                  } else {
                                    vErrors = null;
                                  }
                                }
                              }
                              var valid56 = _errs136 === errors;
                            } else {
                              var valid56 = true;
                            }
                            if (valid56) {
                              if (data.reason !== void 0) {
                                let data48 = data.reason;
                                const _errs141 = errors;
                                if (!(data48 === "awaiting-approval" || data48 === "rehearsal-failed" || data48 === "rehearsal-could-not-check" || data48 === "health-failed" || data48 === "health-could-not-check")) {
                                  const err96 = { instancePath: instancePath + "/reason", schemaPath: "#/oneOf/3/properties/reason/enum", keyword: "enum", params: { allowedValues: schema42.oneOf[3].properties.reason.enum }, message: "must be equal to one of the allowed values" };
                                  if (vErrors === null) {
                                    vErrors = [err96];
                                  } else {
                                    vErrors.push(err96);
                                  }
                                  errors++;
                                }
                                var valid56 = _errs141 === errors;
                              } else {
                                var valid56 = true;
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        } else {
          const err97 = { instancePath, schemaPath: "#/oneOf/3/type", keyword: "type", params: { type: "object" }, message: "must be object" };
          if (vErrors === null) {
            vErrors = [err97];
          } else {
            vErrors.push(err97);
          }
          errors++;
        }
      }
      var _valid0 = _errs78 === errors;
      if (_valid0 && valid0) {
        valid0 = false;
        passing0 = [passing0, 3];
      } else {
        if (_valid0) {
          valid0 = true;
          passing0 = 3;
          if (props2 !== true) {
            props2 = true;
          }
        }
      }
    }
  }
  if (!valid0) {
    const err98 = { instancePath, schemaPath: "#/oneOf", keyword: "oneOf", params: { passingSchemas: passing0 }, message: "must match exactly one schema in oneOf" };
    if (vErrors === null) {
      vErrors = [err98];
    } else {
      vErrors.push(err98);
    }
    errors++;
    validate31.errors = vErrors;
    return false;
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
  validate31.errors = vErrors;
  evaluated0.props = props2;
  return errors === 0;
}
validate31.evaluated = { "dynamicProps": true, "dynamicItems": false };
function validate20(data, { instancePath = "", parentData, parentDataProperty, rootData = data, dynamicAnchors = {} } = {}) {
  let vErrors = null;
  let errors = 0;
  const evaluated0 = validate20.evaluated;
  if (evaluated0.dynamicProps) {
    evaluated0.props = void 0;
  }
  if (evaluated0.dynamicItems) {
    evaluated0.items = void 0;
  }
  if (errors === 0) {
    if (Array.isArray(data)) {
      if (data.length > 2) {
        validate20.errors = [{ instancePath, schemaPath: "#/maxItems", keyword: "maxItems", params: { limit: 2 }, message: "must NOT have more than 2 items" }];
        return false;
      } else {
        if (data.length < 2) {
          validate20.errors = [{ instancePath, schemaPath: "#/minItems", keyword: "minItems", params: { limit: 2 }, message: "must NOT have fewer than 2 items" }];
          return false;
        } else {
          const len0 = data.length;
          if (len0 > 0) {
            const _errs1 = errors;
            if (!validate21(data[0], { instancePath: instancePath + "/0", parentData: data, parentDataProperty: 0, rootData, dynamicAnchors })) {
              vErrors = vErrors === null ? validate21.errors : vErrors.concat(validate21.errors);
              errors = vErrors.length;
            }
            var valid0 = _errs1 === errors;
          }
          if (valid0) {
            if (len0 > 1) {
              const _errs2 = errors;
              if (!validate31(data[1], { instancePath: instancePath + "/1", parentData: data, parentDataProperty: 1, rootData, dynamicAnchors })) {
                vErrors = vErrors === null ? validate31.errors : vErrors.concat(validate31.errors);
                errors = vErrors.length;
              }
              var valid0 = _errs2 === errors;
            }
          }
        }
      }
    } else {
      validate20.errors = [{ instancePath, schemaPath: "#/type", keyword: "type", params: { type: "array" }, message: "must be array" }];
      return false;
    }
  }
  validate20.errors = vErrors;
  return errors === 0;
}
validate20.evaluated = { "items": 2, "dynamicProps": false, "dynamicItems": false };
