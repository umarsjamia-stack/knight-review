(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // node_modules/chess.js/dist/esm/chess.js
  function rootNode(comment) {
    return comment !== null ? { comment, variations: [] } : { variations: [] };
  }
  function node(move, suffix, nag, comment, variations) {
    const node2 = { move, variations };
    if (suffix) {
      node2.suffix = suffix;
    }
    if (nag) {
      node2.nag = nag;
    }
    if (comment !== null) {
      node2.comment = comment;
    }
    return node2;
  }
  function lineToTree(...nodes) {
    const [root, ...rest] = nodes;
    let parent = root;
    for (const child of rest) {
      if (child !== null) {
        parent.variations = [child, ...child.variations];
        child.variations = [];
        parent = child;
      }
    }
    return root;
  }
  function pgn(headers, game) {
    if (game.marker && game.marker.comment) {
      let node2 = game.root;
      while (true) {
        const next = node2.variations[0];
        if (!next) {
          node2.comment = game.marker.comment;
          break;
        }
        node2 = next;
      }
    }
    return {
      headers,
      root: game.root,
      result: (game.marker && game.marker.result) ?? void 0
    };
  }
  function peg$subclass(child, parent) {
    function C() {
      this.constructor = child;
    }
    C.prototype = parent.prototype;
    child.prototype = new C();
  }
  function peg$SyntaxError(message, expected, found, location2) {
    var self = Error.call(this, message);
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(self, peg$SyntaxError.prototype);
    }
    self.expected = expected;
    self.found = found;
    self.location = location2;
    self.name = "SyntaxError";
    return self;
  }
  function peg$padEnd(str, targetLength, padString) {
    padString = padString || " ";
    if (str.length > targetLength) {
      return str;
    }
    targetLength -= str.length;
    padString += padString.repeat(targetLength);
    return str + padString.slice(0, targetLength);
  }
  function peg$parse(input, options) {
    options = options !== void 0 ? options : {};
    var peg$FAILED = {};
    var peg$source = options.grammarSource;
    var peg$startRuleFunctions = { pgn: peg$parsepgn };
    var peg$startRuleFunction = peg$parsepgn;
    var peg$c0 = "[";
    var peg$c1 = '"';
    var peg$c2 = "]";
    var peg$c3 = ".";
    var peg$c4 = "O-O-O";
    var peg$c5 = "O-O";
    var peg$c6 = "0-0-0";
    var peg$c7 = "0-0";
    var peg$c8 = "$";
    var peg$c9 = "{";
    var peg$c10 = "}";
    var peg$c11 = ";";
    var peg$c12 = "(";
    var peg$c13 = ")";
    var peg$c14 = "1-0";
    var peg$c15 = "0-1";
    var peg$c16 = "1/2-1/2";
    var peg$c17 = "*";
    var peg$r0 = /^[a-zA-Z]/;
    var peg$r1 = /^[^"]/;
    var peg$r2 = /^[0-9]/;
    var peg$r3 = /^[.]/;
    var peg$r4 = /^[a-zA-Z1-8\-=]/;
    var peg$r5 = /^[+#]/;
    var peg$r6 = /^[!?]/;
    var peg$r7 = /^[^}]/;
    var peg$r8 = /^[^\r\n]/;
    var peg$r9 = /^[ \t\r\n]/;
    var peg$e0 = peg$otherExpectation("tag pair");
    var peg$e1 = peg$literalExpectation("[", false);
    var peg$e2 = peg$literalExpectation('"', false);
    var peg$e3 = peg$literalExpectation("]", false);
    var peg$e4 = peg$otherExpectation("tag name");
    var peg$e5 = peg$classExpectation([["a", "z"], ["A", "Z"]], false, false);
    var peg$e6 = peg$otherExpectation("tag value");
    var peg$e7 = peg$classExpectation(['"'], true, false);
    var peg$e8 = peg$otherExpectation("move number");
    var peg$e9 = peg$classExpectation([["0", "9"]], false, false);
    var peg$e10 = peg$literalExpectation(".", false);
    var peg$e11 = peg$classExpectation(["."], false, false);
    var peg$e12 = peg$otherExpectation("standard algebraic notation");
    var peg$e13 = peg$literalExpectation("O-O-O", false);
    var peg$e14 = peg$literalExpectation("O-O", false);
    var peg$e15 = peg$literalExpectation("0-0-0", false);
    var peg$e16 = peg$literalExpectation("0-0", false);
    var peg$e17 = peg$classExpectation([["a", "z"], ["A", "Z"], ["1", "8"], "-", "="], false, false);
    var peg$e18 = peg$classExpectation(["+", "#"], false, false);
    var peg$e19 = peg$otherExpectation("suffix annotation");
    var peg$e20 = peg$classExpectation(["!", "?"], false, false);
    var peg$e21 = peg$otherExpectation("NAG");
    var peg$e22 = peg$literalExpectation("$", false);
    var peg$e23 = peg$otherExpectation("brace comment");
    var peg$e24 = peg$literalExpectation("{", false);
    var peg$e25 = peg$classExpectation(["}"], true, false);
    var peg$e26 = peg$literalExpectation("}", false);
    var peg$e27 = peg$otherExpectation("rest of line comment");
    var peg$e28 = peg$literalExpectation(";", false);
    var peg$e29 = peg$classExpectation(["\r", "\n"], true, false);
    var peg$e30 = peg$otherExpectation("variation");
    var peg$e31 = peg$literalExpectation("(", false);
    var peg$e32 = peg$literalExpectation(")", false);
    var peg$e33 = peg$otherExpectation("game termination marker");
    var peg$e34 = peg$literalExpectation("1-0", false);
    var peg$e35 = peg$literalExpectation("0-1", false);
    var peg$e36 = peg$literalExpectation("1/2-1/2", false);
    var peg$e37 = peg$literalExpectation("*", false);
    var peg$e38 = peg$otherExpectation("whitespace");
    var peg$e39 = peg$classExpectation([" ", "	", "\r", "\n"], false, false);
    var peg$f0 = function(headers, game) {
      return pgn(headers, game);
    };
    var peg$f1 = function(tagPairs) {
      return Object.fromEntries(tagPairs);
    };
    var peg$f2 = function(tagName, tagValue) {
      return [tagName, tagValue];
    };
    var peg$f3 = function(root, marker) {
      return { root, marker };
    };
    var peg$f4 = function(comment, moves) {
      return lineToTree(rootNode(comment), ...moves.flat());
    };
    var peg$f5 = function(san, suffix, nag, comment, variations) {
      return node(san, suffix, nag, comment, variations);
    };
    var peg$f6 = function(nag) {
      return nag;
    };
    var peg$f7 = function(comment) {
      return comment.replace(/[\r\n]+/g, " ");
    };
    var peg$f8 = function(comment) {
      return comment.trim();
    };
    var peg$f9 = function(line) {
      return line;
    };
    var peg$f10 = function(result, comment) {
      return { result, comment };
    };
    var peg$currPos = options.peg$currPos | 0;
    var peg$posDetailsCache = [{ line: 1, column: 1 }];
    var peg$maxFailPos = peg$currPos;
    var peg$maxFailExpected = options.peg$maxFailExpected || [];
    var peg$silentFails = options.peg$silentFails | 0;
    var peg$result;
    if (options.startRule) {
      if (!(options.startRule in peg$startRuleFunctions)) {
        throw new Error(`Can't start parsing from rule "` + options.startRule + '".');
      }
      peg$startRuleFunction = peg$startRuleFunctions[options.startRule];
    }
    function peg$literalExpectation(text, ignoreCase) {
      return { type: "literal", text, ignoreCase };
    }
    function peg$classExpectation(parts, inverted, ignoreCase) {
      return { type: "class", parts, inverted, ignoreCase };
    }
    function peg$endExpectation() {
      return { type: "end" };
    }
    function peg$otherExpectation(description) {
      return { type: "other", description };
    }
    function peg$computePosDetails(pos) {
      var details = peg$posDetailsCache[pos];
      var p;
      if (details) {
        return details;
      } else {
        if (pos >= peg$posDetailsCache.length) {
          p = peg$posDetailsCache.length - 1;
        } else {
          p = pos;
          while (!peg$posDetailsCache[--p]) {
          }
        }
        details = peg$posDetailsCache[p];
        details = {
          line: details.line,
          column: details.column
        };
        while (p < pos) {
          if (input.charCodeAt(p) === 10) {
            details.line++;
            details.column = 1;
          } else {
            details.column++;
          }
          p++;
        }
        peg$posDetailsCache[pos] = details;
        return details;
      }
    }
    function peg$computeLocation(startPos, endPos, offset) {
      var startPosDetails = peg$computePosDetails(startPos);
      var endPosDetails = peg$computePosDetails(endPos);
      var res = {
        source: peg$source,
        start: {
          offset: startPos,
          line: startPosDetails.line,
          column: startPosDetails.column
        },
        end: {
          offset: endPos,
          line: endPosDetails.line,
          column: endPosDetails.column
        }
      };
      return res;
    }
    function peg$fail(expected) {
      if (peg$currPos < peg$maxFailPos) {
        return;
      }
      if (peg$currPos > peg$maxFailPos) {
        peg$maxFailPos = peg$currPos;
        peg$maxFailExpected = [];
      }
      peg$maxFailExpected.push(expected);
    }
    function peg$buildStructuredError(expected, found, location2) {
      return new peg$SyntaxError(
        peg$SyntaxError.buildMessage(expected, found),
        expected,
        found,
        location2
      );
    }
    function peg$parsepgn() {
      var s0, s1, s2;
      s0 = peg$currPos;
      s1 = peg$parsetagPairSection();
      s2 = peg$parsemoveTextSection();
      s0 = peg$f0(s1, s2);
      return s0;
    }
    function peg$parsetagPairSection() {
      var s0, s1, s2;
      s0 = peg$currPos;
      s1 = [];
      s2 = peg$parsetagPair();
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = peg$parsetagPair();
      }
      s2 = peg$parse_();
      s0 = peg$f1(s1);
      return s0;
    }
    function peg$parsetagPair() {
      var s0, s2, s4, s6, s7, s8, s10;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 91) {
        s2 = peg$c0;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e1);
        }
      }
      if (s2 !== peg$FAILED) {
        peg$parse_();
        s4 = peg$parsetagName();
        if (s4 !== peg$FAILED) {
          peg$parse_();
          if (input.charCodeAt(peg$currPos) === 34) {
            s6 = peg$c1;
            peg$currPos++;
          } else {
            s6 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e2);
            }
          }
          if (s6 !== peg$FAILED) {
            s7 = peg$parsetagValue();
            if (input.charCodeAt(peg$currPos) === 34) {
              s8 = peg$c1;
              peg$currPos++;
            } else {
              s8 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e2);
              }
            }
            if (s8 !== peg$FAILED) {
              peg$parse_();
              if (input.charCodeAt(peg$currPos) === 93) {
                s10 = peg$c2;
                peg$currPos++;
              } else {
                s10 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e3);
                }
              }
              if (s10 !== peg$FAILED) {
                s0 = peg$f2(s4, s7);
              } else {
                peg$currPos = s0;
                s0 = peg$FAILED;
              }
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e0);
        }
      }
      return s0;
    }
    function peg$parsetagName() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r0.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e5);
        }
      }
      if (s2 !== peg$FAILED) {
        while (s2 !== peg$FAILED) {
          s1.push(s2);
          s2 = input.charAt(peg$currPos);
          if (peg$r0.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e5);
            }
          }
        }
      } else {
        s1 = peg$FAILED;
      }
      if (s1 !== peg$FAILED) {
        s0 = input.substring(s0, peg$currPos);
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e4);
        }
      }
      return s0;
    }
    function peg$parsetagValue() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r1.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e7);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = input.charAt(peg$currPos);
        if (peg$r1.test(s2)) {
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e7);
          }
        }
      }
      s0 = input.substring(s0, peg$currPos);
      peg$silentFails--;
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e6);
      }
      return s0;
    }
    function peg$parsemoveTextSection() {
      var s0, s1, s3;
      s0 = peg$currPos;
      s1 = peg$parseline();
      peg$parse_();
      s3 = peg$parsegameTerminationMarker();
      if (s3 === peg$FAILED) {
        s3 = null;
      }
      peg$parse_();
      s0 = peg$f3(s1, s3);
      return s0;
    }
    function peg$parseline() {
      var s0, s1, s2, s3;
      s0 = peg$currPos;
      s1 = peg$parsecomment();
      if (s1 === peg$FAILED) {
        s1 = null;
      }
      s2 = [];
      s3 = peg$parsemove();
      while (s3 !== peg$FAILED) {
        s2.push(s3);
        s3 = peg$parsemove();
      }
      s0 = peg$f4(s1, s2);
      return s0;
    }
    function peg$parsemove() {
      var s0, s4, s5, s6, s7, s8, s9, s10;
      s0 = peg$currPos;
      peg$parse_();
      peg$parsemoveNumber();
      peg$parse_();
      s4 = peg$parsesan();
      if (s4 !== peg$FAILED) {
        s5 = peg$parsesuffixAnnotation();
        if (s5 === peg$FAILED) {
          s5 = null;
        }
        s6 = [];
        s7 = peg$parsenag();
        while (s7 !== peg$FAILED) {
          s6.push(s7);
          s7 = peg$parsenag();
        }
        s7 = peg$parse_();
        s8 = peg$parsecomment();
        if (s8 === peg$FAILED) {
          s8 = null;
        }
        s9 = [];
        s10 = peg$parsevariation();
        while (s10 !== peg$FAILED) {
          s9.push(s10);
          s10 = peg$parsevariation();
        }
        s0 = peg$f5(s4, s5, s6, s8, s9);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      return s0;
    }
    function peg$parsemoveNumber() {
      var s0, s1, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r2.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e9);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = input.charAt(peg$currPos);
        if (peg$r2.test(s2)) {
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e9);
          }
        }
      }
      if (input.charCodeAt(peg$currPos) === 46) {
        s2 = peg$c3;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e10);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$parse_();
        s4 = [];
        s5 = input.charAt(peg$currPos);
        if (peg$r3.test(s5)) {
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e11);
          }
        }
        while (s5 !== peg$FAILED) {
          s4.push(s5);
          s5 = input.charAt(peg$currPos);
          if (peg$r3.test(s5)) {
            peg$currPos++;
          } else {
            s5 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e11);
            }
          }
        }
        s1 = [s1, s2, s3, s4];
        s0 = s1;
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e8);
        }
      }
      return s0;
    }
    function peg$parsesan() {
      var s0, s1, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = peg$currPos;
      if (input.substr(peg$currPos, 5) === peg$c4) {
        s2 = peg$c4;
        peg$currPos += 5;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e13);
        }
      }
      if (s2 === peg$FAILED) {
        if (input.substr(peg$currPos, 3) === peg$c5) {
          s2 = peg$c5;
          peg$currPos += 3;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e14);
          }
        }
        if (s2 === peg$FAILED) {
          if (input.substr(peg$currPos, 5) === peg$c6) {
            s2 = peg$c6;
            peg$currPos += 5;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e15);
            }
          }
          if (s2 === peg$FAILED) {
            if (input.substr(peg$currPos, 3) === peg$c7) {
              s2 = peg$c7;
              peg$currPos += 3;
            } else {
              s2 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e16);
              }
            }
            if (s2 === peg$FAILED) {
              s2 = peg$currPos;
              s3 = input.charAt(peg$currPos);
              if (peg$r0.test(s3)) {
                peg$currPos++;
              } else {
                s3 = peg$FAILED;
                if (peg$silentFails === 0) {
                  peg$fail(peg$e5);
                }
              }
              if (s3 !== peg$FAILED) {
                s4 = [];
                s5 = input.charAt(peg$currPos);
                if (peg$r4.test(s5)) {
                  peg$currPos++;
                } else {
                  s5 = peg$FAILED;
                  if (peg$silentFails === 0) {
                    peg$fail(peg$e17);
                  }
                }
                if (s5 !== peg$FAILED) {
                  while (s5 !== peg$FAILED) {
                    s4.push(s5);
                    s5 = input.charAt(peg$currPos);
                    if (peg$r4.test(s5)) {
                      peg$currPos++;
                    } else {
                      s5 = peg$FAILED;
                      if (peg$silentFails === 0) {
                        peg$fail(peg$e17);
                      }
                    }
                  }
                } else {
                  s4 = peg$FAILED;
                }
                if (s4 !== peg$FAILED) {
                  s3 = [s3, s4];
                  s2 = s3;
                } else {
                  peg$currPos = s2;
                  s2 = peg$FAILED;
                }
              } else {
                peg$currPos = s2;
                s2 = peg$FAILED;
              }
            }
          }
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = input.charAt(peg$currPos);
        if (peg$r5.test(s3)) {
          peg$currPos++;
        } else {
          s3 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e18);
          }
        }
        if (s3 === peg$FAILED) {
          s3 = null;
        }
        s2 = [s2, s3];
        s1 = s2;
      } else {
        peg$currPos = s1;
        s1 = peg$FAILED;
      }
      if (s1 !== peg$FAILED) {
        s0 = input.substring(s0, peg$currPos);
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e12);
        }
      }
      return s0;
    }
    function peg$parsesuffixAnnotation() {
      var s0, s1, s2;
      peg$silentFails++;
      s0 = peg$currPos;
      s1 = [];
      s2 = input.charAt(peg$currPos);
      if (peg$r6.test(s2)) {
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e20);
        }
      }
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        if (s1.length >= 2) {
          s2 = peg$FAILED;
        } else {
          s2 = input.charAt(peg$currPos);
          if (peg$r6.test(s2)) {
            peg$currPos++;
          } else {
            s2 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e20);
            }
          }
        }
      }
      if (s1.length < 1) {
        peg$currPos = s0;
        s0 = peg$FAILED;
      } else {
        s0 = s1;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e19);
        }
      }
      return s0;
    }
    function peg$parsenag() {
      var s0, s2, s3, s4, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 36) {
        s2 = peg$c8;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e22);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$currPos;
        s4 = [];
        s5 = input.charAt(peg$currPos);
        if (peg$r2.test(s5)) {
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e9);
          }
        }
        if (s5 !== peg$FAILED) {
          while (s5 !== peg$FAILED) {
            s4.push(s5);
            s5 = input.charAt(peg$currPos);
            if (peg$r2.test(s5)) {
              peg$currPos++;
            } else {
              s5 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e9);
              }
            }
          }
        } else {
          s4 = peg$FAILED;
        }
        if (s4 !== peg$FAILED) {
          s3 = input.substring(s3, peg$currPos);
        } else {
          s3 = s4;
        }
        if (s3 !== peg$FAILED) {
          s0 = peg$f6(s3);
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e21);
        }
      }
      return s0;
    }
    function peg$parsecomment() {
      var s0;
      s0 = peg$parsebraceComment();
      if (s0 === peg$FAILED) {
        s0 = peg$parserestOfLineComment();
      }
      return s0;
    }
    function peg$parsebraceComment() {
      var s0, s1, s2, s3, s4;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.charCodeAt(peg$currPos) === 123) {
        s1 = peg$c9;
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e24);
        }
      }
      if (s1 !== peg$FAILED) {
        s2 = peg$currPos;
        s3 = [];
        s4 = input.charAt(peg$currPos);
        if (peg$r7.test(s4)) {
          peg$currPos++;
        } else {
          s4 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e25);
          }
        }
        while (s4 !== peg$FAILED) {
          s3.push(s4);
          s4 = input.charAt(peg$currPos);
          if (peg$r7.test(s4)) {
            peg$currPos++;
          } else {
            s4 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e25);
            }
          }
        }
        s2 = input.substring(s2, peg$currPos);
        if (input.charCodeAt(peg$currPos) === 125) {
          s3 = peg$c10;
          peg$currPos++;
        } else {
          s3 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e26);
          }
        }
        if (s3 !== peg$FAILED) {
          s0 = peg$f7(s2);
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e23);
        }
      }
      return s0;
    }
    function peg$parserestOfLineComment() {
      var s0, s1, s2, s3, s4;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.charCodeAt(peg$currPos) === 59) {
        s1 = peg$c11;
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e28);
        }
      }
      if (s1 !== peg$FAILED) {
        s2 = peg$currPos;
        s3 = [];
        s4 = input.charAt(peg$currPos);
        if (peg$r8.test(s4)) {
          peg$currPos++;
        } else {
          s4 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e29);
          }
        }
        while (s4 !== peg$FAILED) {
          s3.push(s4);
          s4 = input.charAt(peg$currPos);
          if (peg$r8.test(s4)) {
            peg$currPos++;
          } else {
            s4 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e29);
            }
          }
        }
        s2 = input.substring(s2, peg$currPos);
        s0 = peg$f8(s2);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e27);
        }
      }
      return s0;
    }
    function peg$parsevariation() {
      var s0, s2, s3, s5;
      peg$silentFails++;
      s0 = peg$currPos;
      peg$parse_();
      if (input.charCodeAt(peg$currPos) === 40) {
        s2 = peg$c12;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e31);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$parseline();
        if (s3 !== peg$FAILED) {
          peg$parse_();
          if (input.charCodeAt(peg$currPos) === 41) {
            s5 = peg$c13;
            peg$currPos++;
          } else {
            s5 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e32);
            }
          }
          if (s5 !== peg$FAILED) {
            s0 = peg$f9(s3);
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        if (peg$silentFails === 0) {
          peg$fail(peg$e30);
        }
      }
      return s0;
    }
    function peg$parsegameTerminationMarker() {
      var s0, s1, s3;
      peg$silentFails++;
      s0 = peg$currPos;
      if (input.substr(peg$currPos, 3) === peg$c14) {
        s1 = peg$c14;
        peg$currPos += 3;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e34);
        }
      }
      if (s1 === peg$FAILED) {
        if (input.substr(peg$currPos, 3) === peg$c15) {
          s1 = peg$c15;
          peg$currPos += 3;
        } else {
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e35);
          }
        }
        if (s1 === peg$FAILED) {
          if (input.substr(peg$currPos, 7) === peg$c16) {
            s1 = peg$c16;
            peg$currPos += 7;
          } else {
            s1 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$e36);
            }
          }
          if (s1 === peg$FAILED) {
            if (input.charCodeAt(peg$currPos) === 42) {
              s1 = peg$c17;
              peg$currPos++;
            } else {
              s1 = peg$FAILED;
              if (peg$silentFails === 0) {
                peg$fail(peg$e37);
              }
            }
          }
        }
      }
      if (s1 !== peg$FAILED) {
        peg$parse_();
        s3 = peg$parsecomment();
        if (s3 === peg$FAILED) {
          s3 = null;
        }
        s0 = peg$f10(s1, s3);
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
      peg$silentFails--;
      if (s0 === peg$FAILED) {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e33);
        }
      }
      return s0;
    }
    function peg$parse_() {
      var s0, s1;
      peg$silentFails++;
      s0 = [];
      s1 = input.charAt(peg$currPos);
      if (peg$r9.test(s1)) {
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$e39);
        }
      }
      while (s1 !== peg$FAILED) {
        s0.push(s1);
        s1 = input.charAt(peg$currPos);
        if (peg$r9.test(s1)) {
          peg$currPos++;
        } else {
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$e39);
          }
        }
      }
      peg$silentFails--;
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$e38);
      }
      return s0;
    }
    peg$result = peg$startRuleFunction();
    if (options.peg$library) {
      return (
        /** @type {any} */
        {
          peg$result,
          peg$currPos,
          peg$FAILED,
          peg$maxFailExpected,
          peg$maxFailPos
        }
      );
    }
    if (peg$result !== peg$FAILED && peg$currPos === input.length) {
      return peg$result;
    } else {
      if (peg$result !== peg$FAILED && peg$currPos < input.length) {
        peg$fail(peg$endExpectation());
      }
      throw peg$buildStructuredError(
        peg$maxFailExpected,
        peg$maxFailPos < input.length ? input.charAt(peg$maxFailPos) : null,
        peg$maxFailPos < input.length ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1) : peg$computeLocation(peg$maxFailPos, peg$maxFailPos)
      );
    }
  }
  function rotl(x, k) {
    return (x << k | x >> 64n - k) & 0xffffffffffffffffn;
  }
  function wrappingMul(x, y) {
    return x * y & MASK64;
  }
  function xoroshiro128(state) {
    return function() {
      let s0 = BigInt(state & MASK64);
      let s1 = BigInt(state >> 64n & MASK64);
      const result = wrappingMul(rotl(wrappingMul(s0, 5n), 7n), 9n);
      s1 ^= s0;
      s0 = (rotl(s0, 24n) ^ s1 ^ s1 << 16n) & MASK64;
      s1 = rotl(s1, 37n);
      state = s1 << 64n | s0;
      return result;
    };
  }
  function rank(square) {
    return square >> 4;
  }
  function file(square) {
    return square & 15;
  }
  function isDigit(c) {
    return "0123456789".indexOf(c) !== -1;
  }
  function algebraic(square) {
    const f = file(square);
    const r = rank(square);
    return "abcdefgh".substring(f, f + 1) + "87654321".substring(r, r + 1);
  }
  function swapColor(color) {
    return color === WHITE ? BLACK : WHITE;
  }
  function validateFen(fen) {
    const tokens = fen.split(/\s+/);
    if (tokens.length !== 6) {
      return {
        ok: false,
        error: "Invalid FEN: must contain six space-delimited fields"
      };
    }
    const moveNumber = parseInt(tokens[5], 10);
    if (isNaN(moveNumber) || moveNumber <= 0) {
      return {
        ok: false,
        error: "Invalid FEN: move number must be a positive integer"
      };
    }
    const halfMoves = parseInt(tokens[4], 10);
    if (isNaN(halfMoves) || halfMoves < 0) {
      return {
        ok: false,
        error: "Invalid FEN: half move counter number must be a non-negative integer"
      };
    }
    if (!/^(-|[abcdefgh][36])$/.test(tokens[3])) {
      return { ok: false, error: "Invalid FEN: en-passant square is invalid" };
    }
    if (/[^kKqQ-]/.test(tokens[2])) {
      return { ok: false, error: "Invalid FEN: castling availability is invalid" };
    }
    if (!/^(w|b)$/.test(tokens[1])) {
      return { ok: false, error: "Invalid FEN: side-to-move is invalid" };
    }
    const rows = tokens[0].split("/");
    if (rows.length !== 8) {
      return {
        ok: false,
        error: "Invalid FEN: piece data does not contain 8 '/'-delimited rows"
      };
    }
    for (let i = 0; i < rows.length; i++) {
      let sumFields = 0;
      let previousWasNumber = false;
      for (let k = 0; k < rows[i].length; k++) {
        if (isDigit(rows[i][k])) {
          if (previousWasNumber) {
            return {
              ok: false,
              error: "Invalid FEN: piece data is invalid (consecutive number)"
            };
          }
          sumFields += parseInt(rows[i][k], 10);
          previousWasNumber = true;
        } else {
          if (!/^[prnbqkPRNBQK]$/.test(rows[i][k])) {
            return {
              ok: false,
              error: "Invalid FEN: piece data is invalid (invalid piece)"
            };
          }
          sumFields += 1;
          previousWasNumber = false;
        }
      }
      if (sumFields !== 8) {
        return {
          ok: false,
          error: "Invalid FEN: piece data is invalid (too many squares in rank)"
        };
      }
    }
    if (tokens[3][1] == "3" && tokens[1] == "w" || tokens[3][1] == "6" && tokens[1] == "b") {
      return { ok: false, error: "Invalid FEN: illegal en-passant square" };
    }
    const kings = [
      { color: "white", regex: /K/g },
      { color: "black", regex: /k/g }
    ];
    for (const { color, regex } of kings) {
      if (!regex.test(tokens[0])) {
        return { ok: false, error: `Invalid FEN: missing ${color} king` };
      }
      if ((tokens[0].match(regex) || []).length > 1) {
        return { ok: false, error: `Invalid FEN: too many ${color} kings` };
      }
    }
    if (Array.from(rows[0] + rows[7]).some((char) => char.toUpperCase() === "P")) {
      return {
        ok: false,
        error: "Invalid FEN: some pawns are on the edge rows"
      };
    }
    return { ok: true };
  }
  function getDisambiguator(move, moves) {
    const from = move.from;
    const to = move.to;
    const piece = move.piece;
    let ambiguities = 0;
    let sameRank = 0;
    let sameFile = 0;
    for (let i = 0, len = moves.length; i < len; i++) {
      const ambigFrom = moves[i].from;
      const ambigTo = moves[i].to;
      const ambigPiece = moves[i].piece;
      if (piece === ambigPiece && from !== ambigFrom && to === ambigTo) {
        ambiguities++;
        if (rank(from) === rank(ambigFrom)) {
          sameRank++;
        }
        if (file(from) === file(ambigFrom)) {
          sameFile++;
        }
      }
    }
    if (ambiguities > 0) {
      if (sameRank > 0 && sameFile > 0) {
        return algebraic(from);
      } else if (sameFile > 0) {
        return algebraic(from).charAt(1);
      } else {
        return algebraic(from).charAt(0);
      }
    }
    return "";
  }
  function addMove(moves, color, from, to, piece, captured = void 0, flags = BITS.NORMAL) {
    const r = rank(to);
    if (piece === PAWN && (r === RANK_1 || r === RANK_8)) {
      for (let i = 0; i < PROMOTIONS.length; i++) {
        const promotion = PROMOTIONS[i];
        moves.push({
          color,
          from,
          to,
          piece,
          captured,
          promotion,
          flags: flags | BITS.PROMOTION
        });
      }
    } else {
      moves.push({
        color,
        from,
        to,
        piece,
        captured,
        flags
      });
    }
  }
  function inferPieceType(san) {
    let pieceType = san.charAt(0);
    if (pieceType >= "a" && pieceType <= "h") {
      const matches = san.match(/[a-h]\d.*[a-h]\d/);
      if (matches) {
        return void 0;
      }
      return PAWN;
    }
    pieceType = pieceType.toLowerCase();
    if (pieceType === "o") {
      return KING;
    }
    return pieceType;
  }
  function strippedSan(move) {
    return move.replace(/=/, "").replace(/[+#]?[?!]*$/, "");
  }
  var MASK64, rand, PIECE_KEYS, EP_KEYS, CASTLING_KEYS, SIDE_KEY, WHITE, BLACK, PAWN, KNIGHT, BISHOP, ROOK, QUEEN, KING, DEFAULT_POSITION, Move, EMPTY, FLAGS, BITS, SEVEN_TAG_ROSTER, SUPLEMENTAL_TAGS, HEADER_TEMPLATE, Ox88, PAWN_OFFSETS, PIECE_OFFSETS, ATTACKS, RAYS, PIECE_MASKS, SYMBOLS, PROMOTIONS, RANK_1, RANK_2, RANK_7, RANK_8, SIDES, ROOKS, SECOND_RANK, SAN_NULLMOVE, Chess;
  var init_chess = __esm({
    "node_modules/chess.js/dist/esm/chess.js"() {
      peg$subclass(peg$SyntaxError, Error);
      peg$SyntaxError.prototype.format = function(sources) {
        var str = "Error: " + this.message;
        if (this.location) {
          var src = null;
          var k;
          for (k = 0; k < sources.length; k++) {
            if (sources[k].source === this.location.source) {
              src = sources[k].text.split(/\r\n|\n|\r/g);
              break;
            }
          }
          var s = this.location.start;
          var offset_s = this.location.source && typeof this.location.source.offset === "function" ? this.location.source.offset(s) : s;
          var loc = this.location.source + ":" + offset_s.line + ":" + offset_s.column;
          if (src) {
            var e = this.location.end;
            var filler = peg$padEnd("", offset_s.line.toString().length, " ");
            var line = src[s.line - 1];
            var last = s.line === e.line ? e.column : line.length + 1;
            var hatLen = last - s.column || 1;
            str += "\n --> " + loc + "\n" + filler + " |\n" + offset_s.line + " | " + line + "\n" + filler + " | " + peg$padEnd("", s.column - 1, " ") + peg$padEnd("", hatLen, "^");
          } else {
            str += "\n at " + loc;
          }
        }
        return str;
      };
      peg$SyntaxError.buildMessage = function(expected, found) {
        var DESCRIBE_EXPECTATION_FNS = {
          literal: function(expectation) {
            return '"' + literalEscape(expectation.text) + '"';
          },
          class: function(expectation) {
            var escapedParts = expectation.parts.map(function(part) {
              return Array.isArray(part) ? classEscape(part[0]) + "-" + classEscape(part[1]) : classEscape(part);
            });
            return "[" + (expectation.inverted ? "^" : "") + escapedParts.join("") + "]";
          },
          any: function() {
            return "any character";
          },
          end: function() {
            return "end of input";
          },
          other: function(expectation) {
            return expectation.description;
          }
        };
        function hex(ch) {
          return ch.charCodeAt(0).toString(16).toUpperCase();
        }
        function literalEscape(s) {
          return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
            return "\\x0" + hex(ch);
          }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
            return "\\x" + hex(ch);
          });
        }
        function classEscape(s) {
          return s.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, function(ch) {
            return "\\x0" + hex(ch);
          }).replace(/[\x10-\x1F\x7F-\x9F]/g, function(ch) {
            return "\\x" + hex(ch);
          });
        }
        function describeExpectation(expectation) {
          return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);
        }
        function describeExpected(expected2) {
          var descriptions = expected2.map(describeExpectation);
          var i, j;
          descriptions.sort();
          if (descriptions.length > 0) {
            for (i = 1, j = 1; i < descriptions.length; i++) {
              if (descriptions[i - 1] !== descriptions[i]) {
                descriptions[j] = descriptions[i];
                j++;
              }
            }
            descriptions.length = j;
          }
          switch (descriptions.length) {
            case 1:
              return descriptions[0];
            case 2:
              return descriptions[0] + " or " + descriptions[1];
            default:
              return descriptions.slice(0, -1).join(", ") + ", or " + descriptions[descriptions.length - 1];
          }
        }
        function describeFound(found2) {
          return found2 ? '"' + literalEscape(found2) + '"' : "end of input";
        }
        return "Expected " + describeExpected(expected) + " but " + describeFound(found) + " found.";
      };
      MASK64 = 0xffffffffffffffffn;
      rand = xoroshiro128(0xa187eb39cdcaed8f31c4b365b102e01en);
      PIECE_KEYS = Array.from({ length: 2 }, () => Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => rand())));
      EP_KEYS = Array.from({ length: 8 }, () => rand());
      CASTLING_KEYS = Array.from({ length: 16 }, () => rand());
      SIDE_KEY = rand();
      WHITE = "w";
      BLACK = "b";
      PAWN = "p";
      KNIGHT = "n";
      BISHOP = "b";
      ROOK = "r";
      QUEEN = "q";
      KING = "k";
      DEFAULT_POSITION = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
      Move = class {
        color;
        from;
        to;
        piece;
        captured;
        promotion;
        /**
         * @deprecated This field is deprecated and will be removed in version 2.0.0.
         * Please use move descriptor functions instead: `isCapture`, `isPromotion`,
         * `isEnPassant`, `isKingsideCastle`, `isQueensideCastle`, `isCastle`, and
         * `isBigPawn`
         */
        flags;
        san;
        lan;
        before;
        after;
        constructor(chess, internal) {
          const { color, piece, from, to, flags, captured, promotion } = internal;
          const fromAlgebraic = algebraic(from);
          const toAlgebraic = algebraic(to);
          this.color = color;
          this.piece = piece;
          this.from = fromAlgebraic;
          this.to = toAlgebraic;
          this.san = chess["_moveToSan"](internal, chess["_moves"]({ legal: true }));
          this.lan = fromAlgebraic + toAlgebraic;
          this.before = chess.fen();
          chess["_makeMove"](internal);
          this.after = chess.fen();
          chess["_undoMove"]();
          this.flags = "";
          for (const flag in BITS) {
            if (BITS[flag] & flags) {
              this.flags += FLAGS[flag];
            }
          }
          if (captured) {
            this.captured = captured;
          }
          if (promotion) {
            this.promotion = promotion;
            this.lan += promotion;
          }
        }
        isCapture() {
          return this.flags.indexOf(FLAGS["CAPTURE"]) > -1;
        }
        isPromotion() {
          return this.flags.indexOf(FLAGS["PROMOTION"]) > -1;
        }
        isEnPassant() {
          return this.flags.indexOf(FLAGS["EP_CAPTURE"]) > -1;
        }
        isKingsideCastle() {
          return this.flags.indexOf(FLAGS["KSIDE_CASTLE"]) > -1;
        }
        isQueensideCastle() {
          return this.flags.indexOf(FLAGS["QSIDE_CASTLE"]) > -1;
        }
        isBigPawn() {
          return this.flags.indexOf(FLAGS["BIG_PAWN"]) > -1;
        }
      };
      EMPTY = -1;
      FLAGS = {
        NORMAL: "n",
        CAPTURE: "c",
        BIG_PAWN: "b",
        EP_CAPTURE: "e",
        PROMOTION: "p",
        KSIDE_CASTLE: "k",
        QSIDE_CASTLE: "q",
        NULL_MOVE: "-"
      };
      BITS = {
        NORMAL: 1,
        CAPTURE: 2,
        BIG_PAWN: 4,
        EP_CAPTURE: 8,
        PROMOTION: 16,
        KSIDE_CASTLE: 32,
        QSIDE_CASTLE: 64,
        NULL_MOVE: 128
      };
      SEVEN_TAG_ROSTER = {
        Event: "?",
        Site: "?",
        Date: "????.??.??",
        Round: "?",
        White: "?",
        Black: "?",
        Result: "*"
      };
      SUPLEMENTAL_TAGS = {
        WhiteTitle: null,
        BlackTitle: null,
        WhiteElo: null,
        BlackElo: null,
        WhiteUSCF: null,
        BlackUSCF: null,
        WhiteNA: null,
        BlackNA: null,
        WhiteType: null,
        BlackType: null,
        EventDate: null,
        EventSponsor: null,
        Section: null,
        Stage: null,
        Board: null,
        Opening: null,
        Variation: null,
        SubVariation: null,
        ECO: null,
        NIC: null,
        Time: null,
        UTCTime: null,
        UTCDate: null,
        TimeControl: null,
        SetUp: null,
        FEN: null,
        Termination: null,
        Annotator: null,
        Mode: null,
        PlyCount: null
      };
      HEADER_TEMPLATE = {
        ...SEVEN_TAG_ROSTER,
        ...SUPLEMENTAL_TAGS
      };
      Ox88 = {
        a8: 0,
        b8: 1,
        c8: 2,
        d8: 3,
        e8: 4,
        f8: 5,
        g8: 6,
        h8: 7,
        a7: 16,
        b7: 17,
        c7: 18,
        d7: 19,
        e7: 20,
        f7: 21,
        g7: 22,
        h7: 23,
        a6: 32,
        b6: 33,
        c6: 34,
        d6: 35,
        e6: 36,
        f6: 37,
        g6: 38,
        h6: 39,
        a5: 48,
        b5: 49,
        c5: 50,
        d5: 51,
        e5: 52,
        f5: 53,
        g5: 54,
        h5: 55,
        a4: 64,
        b4: 65,
        c4: 66,
        d4: 67,
        e4: 68,
        f4: 69,
        g4: 70,
        h4: 71,
        a3: 80,
        b3: 81,
        c3: 82,
        d3: 83,
        e3: 84,
        f3: 85,
        g3: 86,
        h3: 87,
        a2: 96,
        b2: 97,
        c2: 98,
        d2: 99,
        e2: 100,
        f2: 101,
        g2: 102,
        h2: 103,
        a1: 112,
        b1: 113,
        c1: 114,
        d1: 115,
        e1: 116,
        f1: 117,
        g1: 118,
        h1: 119
      };
      PAWN_OFFSETS = {
        b: [16, 32, 17, 15],
        w: [-16, -32, -17, -15]
      };
      PIECE_OFFSETS = {
        n: [-18, -33, -31, -14, 18, 33, 31, 14],
        b: [-17, -15, 17, 15],
        r: [-16, 1, 16, -1],
        q: [-17, -16, -15, 1, 17, 16, 15, -1],
        k: [-17, -16, -15, 1, 17, 16, 15, -1]
      };
      ATTACKS = [
        20,
        0,
        0,
        0,
        0,
        0,
        0,
        24,
        0,
        0,
        0,
        0,
        0,
        0,
        20,
        0,
        0,
        20,
        0,
        0,
        0,
        0,
        0,
        24,
        0,
        0,
        0,
        0,
        0,
        20,
        0,
        0,
        0,
        0,
        20,
        0,
        0,
        0,
        0,
        24,
        0,
        0,
        0,
        0,
        20,
        0,
        0,
        0,
        0,
        0,
        0,
        20,
        0,
        0,
        0,
        24,
        0,
        0,
        0,
        20,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        20,
        0,
        0,
        24,
        0,
        0,
        20,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        20,
        2,
        24,
        2,
        20,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        2,
        53,
        56,
        53,
        2,
        0,
        0,
        0,
        0,
        0,
        0,
        24,
        24,
        24,
        24,
        24,
        24,
        56,
        0,
        56,
        24,
        24,
        24,
        24,
        24,
        24,
        0,
        0,
        0,
        0,
        0,
        0,
        2,
        53,
        56,
        53,
        2,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        20,
        2,
        24,
        2,
        20,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        20,
        0,
        0,
        24,
        0,
        0,
        20,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        20,
        0,
        0,
        0,
        24,
        0,
        0,
        0,
        20,
        0,
        0,
        0,
        0,
        0,
        0,
        20,
        0,
        0,
        0,
        0,
        24,
        0,
        0,
        0,
        0,
        20,
        0,
        0,
        0,
        0,
        20,
        0,
        0,
        0,
        0,
        0,
        24,
        0,
        0,
        0,
        0,
        0,
        20,
        0,
        0,
        20,
        0,
        0,
        0,
        0,
        0,
        0,
        24,
        0,
        0,
        0,
        0,
        0,
        0,
        20
      ];
      RAYS = [
        17,
        0,
        0,
        0,
        0,
        0,
        0,
        16,
        0,
        0,
        0,
        0,
        0,
        0,
        15,
        0,
        0,
        17,
        0,
        0,
        0,
        0,
        0,
        16,
        0,
        0,
        0,
        0,
        0,
        15,
        0,
        0,
        0,
        0,
        17,
        0,
        0,
        0,
        0,
        16,
        0,
        0,
        0,
        0,
        15,
        0,
        0,
        0,
        0,
        0,
        0,
        17,
        0,
        0,
        0,
        16,
        0,
        0,
        0,
        15,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        17,
        0,
        0,
        16,
        0,
        0,
        15,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        17,
        0,
        16,
        0,
        15,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        17,
        16,
        15,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        0,
        -1,
        -1,
        -1,
        -1,
        -1,
        -1,
        -1,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        -15,
        -16,
        -17,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        -15,
        0,
        -16,
        0,
        -17,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        -15,
        0,
        0,
        -16,
        0,
        0,
        -17,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        -15,
        0,
        0,
        0,
        -16,
        0,
        0,
        0,
        -17,
        0,
        0,
        0,
        0,
        0,
        0,
        -15,
        0,
        0,
        0,
        0,
        -16,
        0,
        0,
        0,
        0,
        -17,
        0,
        0,
        0,
        0,
        -15,
        0,
        0,
        0,
        0,
        0,
        -16,
        0,
        0,
        0,
        0,
        0,
        -17,
        0,
        0,
        -15,
        0,
        0,
        0,
        0,
        0,
        0,
        -16,
        0,
        0,
        0,
        0,
        0,
        0,
        -17
      ];
      PIECE_MASKS = { p: 1, n: 2, b: 4, r: 8, q: 16, k: 32 };
      SYMBOLS = "pnbrqkPNBRQK";
      PROMOTIONS = [KNIGHT, BISHOP, ROOK, QUEEN];
      RANK_1 = 7;
      RANK_2 = 6;
      RANK_7 = 1;
      RANK_8 = 0;
      SIDES = {
        [KING]: BITS.KSIDE_CASTLE,
        [QUEEN]: BITS.QSIDE_CASTLE
      };
      ROOKS = {
        w: [
          { square: Ox88.a1, flag: BITS.QSIDE_CASTLE },
          { square: Ox88.h1, flag: BITS.KSIDE_CASTLE }
        ],
        b: [
          { square: Ox88.a8, flag: BITS.QSIDE_CASTLE },
          { square: Ox88.h8, flag: BITS.KSIDE_CASTLE }
        ]
      };
      SECOND_RANK = { b: RANK_7, w: RANK_2 };
      SAN_NULLMOVE = "--";
      Chess = class {
        _board = new Array(128);
        _turn = WHITE;
        _header = {};
        _kings = { w: EMPTY, b: EMPTY };
        _epSquare = -1;
        _halfMoves = 0;
        _moveNumber = 0;
        _history = [];
        _comments = {};
        _castling = { w: 0, b: 0 };
        _hash = 0n;
        // tracks number of times a position has been seen for repetition checking
        _positionCount = /* @__PURE__ */ new Map();
        constructor(fen = DEFAULT_POSITION, { skipValidation = false } = {}) {
          this.load(fen, { skipValidation });
        }
        clear({ preserveHeaders = false } = {}) {
          this._board = new Array(128);
          this._kings = { w: EMPTY, b: EMPTY };
          this._turn = WHITE;
          this._castling = { w: 0, b: 0 };
          this._epSquare = EMPTY;
          this._halfMoves = 0;
          this._moveNumber = 1;
          this._history = [];
          this._comments = {};
          this._header = preserveHeaders ? this._header : { ...HEADER_TEMPLATE };
          this._hash = this._computeHash();
          this._positionCount = /* @__PURE__ */ new Map();
          this._header["SetUp"] = null;
          this._header["FEN"] = null;
        }
        load(fen, { skipValidation = false, preserveHeaders = false } = {}) {
          let tokens = fen.split(/\s+/);
          if (tokens.length >= 2 && tokens.length < 6) {
            const adjustments = ["-", "-", "0", "1"];
            fen = tokens.concat(adjustments.slice(-(6 - tokens.length))).join(" ");
          }
          tokens = fen.split(/\s+/);
          if (!skipValidation) {
            const { ok, error } = validateFen(fen);
            if (!ok) {
              throw new Error(error);
            }
          }
          const position = tokens[0];
          let square = 0;
          this.clear({ preserveHeaders });
          for (let i = 0; i < position.length; i++) {
            const piece = position.charAt(i);
            if (piece === "/") {
              square += 8;
            } else if (isDigit(piece)) {
              square += parseInt(piece, 10);
            } else {
              const color = piece < "a" ? WHITE : BLACK;
              this._put({ type: piece.toLowerCase(), color }, algebraic(square));
              square++;
            }
          }
          this._turn = tokens[1];
          if (tokens[2].indexOf("K") > -1) {
            this._castling.w |= BITS.KSIDE_CASTLE;
          }
          if (tokens[2].indexOf("Q") > -1) {
            this._castling.w |= BITS.QSIDE_CASTLE;
          }
          if (tokens[2].indexOf("k") > -1) {
            this._castling.b |= BITS.KSIDE_CASTLE;
          }
          if (tokens[2].indexOf("q") > -1) {
            this._castling.b |= BITS.QSIDE_CASTLE;
          }
          this._epSquare = tokens[3] === "-" ? EMPTY : Ox88[tokens[3]];
          this._halfMoves = parseInt(tokens[4], 10);
          this._moveNumber = parseInt(tokens[5], 10);
          this._hash = this._computeHash();
          this._updateSetup(fen);
          this._incPositionCount();
        }
        fen({ forceEnpassantSquare = false } = {}) {
          let empty = 0;
          let fen = "";
          for (let i = Ox88.a8; i <= Ox88.h1; i++) {
            if (this._board[i]) {
              if (empty > 0) {
                fen += empty;
                empty = 0;
              }
              const { color, type: piece } = this._board[i];
              fen += color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
            } else {
              empty++;
            }
            if (i + 1 & 136) {
              if (empty > 0) {
                fen += empty;
              }
              if (i !== Ox88.h1) {
                fen += "/";
              }
              empty = 0;
              i += 8;
            }
          }
          let castling = "";
          if (this._castling[WHITE] & BITS.KSIDE_CASTLE) {
            castling += "K";
          }
          if (this._castling[WHITE] & BITS.QSIDE_CASTLE) {
            castling += "Q";
          }
          if (this._castling[BLACK] & BITS.KSIDE_CASTLE) {
            castling += "k";
          }
          if (this._castling[BLACK] & BITS.QSIDE_CASTLE) {
            castling += "q";
          }
          castling = castling || "-";
          let epSquare = "-";
          if (this._epSquare !== EMPTY) {
            if (forceEnpassantSquare) {
              epSquare = algebraic(this._epSquare);
            } else {
              const bigPawnSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
              const squares = [bigPawnSquare + 1, bigPawnSquare - 1];
              for (const square of squares) {
                if (square & 136) {
                  continue;
                }
                const color = this._turn;
                if (this._board[square]?.color === color && this._board[square]?.type === PAWN) {
                  this._makeMove({
                    color,
                    from: square,
                    to: this._epSquare,
                    piece: PAWN,
                    captured: PAWN,
                    flags: BITS.EP_CAPTURE
                  });
                  const isLegal = !this._isKingAttacked(color);
                  this._undoMove();
                  if (isLegal) {
                    epSquare = algebraic(this._epSquare);
                    break;
                  }
                }
              }
            }
          }
          return [
            fen,
            this._turn,
            castling,
            epSquare,
            this._halfMoves,
            this._moveNumber
          ].join(" ");
        }
        _pieceKey(i) {
          if (!this._board[i]) {
            return 0n;
          }
          const { color, type } = this._board[i];
          const colorIndex = {
            w: 0,
            b: 1
          }[color];
          const typeIndex = {
            p: 0,
            n: 1,
            b: 2,
            r: 3,
            q: 4,
            k: 5
          }[type];
          return PIECE_KEYS[colorIndex][typeIndex][i];
        }
        _epKey() {
          return this._epSquare === EMPTY ? 0n : EP_KEYS[this._epSquare & 7];
        }
        _castlingKey() {
          const index = this._castling.w >> 5 | this._castling.b >> 3;
          return CASTLING_KEYS[index];
        }
        _computeHash() {
          let hash = 0n;
          for (let i = Ox88.a8; i <= Ox88.h1; i++) {
            if (i & 136) {
              i += 7;
              continue;
            }
            if (this._board[i]) {
              hash ^= this._pieceKey(i);
            }
          }
          hash ^= this._epKey();
          hash ^= this._castlingKey();
          if (this._turn === "b") {
            hash ^= SIDE_KEY;
          }
          return hash;
        }
        /*
         * Called when the initial board setup is changed with put() or remove().
         * modifies the SetUp and FEN properties of the header object. If the FEN
         * is equal to the default position, the SetUp and FEN are deleted the setup
         * is only updated if history.length is zero, ie moves haven't been made.
         */
        _updateSetup(fen) {
          if (this._history.length > 0)
            return;
          if (fen !== DEFAULT_POSITION) {
            this._header["SetUp"] = "1";
            this._header["FEN"] = fen;
          } else {
            this._header["SetUp"] = null;
            this._header["FEN"] = null;
          }
        }
        reset() {
          this.load(DEFAULT_POSITION);
        }
        get(square) {
          return this._board[Ox88[square]];
        }
        findPiece(piece) {
          const squares = [];
          for (let i = Ox88.a8; i <= Ox88.h1; i++) {
            if (i & 136) {
              i += 7;
              continue;
            }
            if (!this._board[i] || this._board[i]?.color !== piece.color) {
              continue;
            }
            if (this._board[i].color === piece.color && this._board[i].type === piece.type) {
              squares.push(algebraic(i));
            }
          }
          return squares;
        }
        put({ type, color }, square) {
          if (this._put({ type, color }, square)) {
            this._updateCastlingRights();
            this._updateEnPassantSquare();
            this._updateSetup(this.fen());
            return true;
          }
          return false;
        }
        _set(sq, piece) {
          this._hash ^= this._pieceKey(sq);
          this._board[sq] = piece;
          this._hash ^= this._pieceKey(sq);
        }
        _put({ type, color }, square) {
          if (SYMBOLS.indexOf(type.toLowerCase()) === -1) {
            return false;
          }
          if (!(square in Ox88)) {
            return false;
          }
          const sq = Ox88[square];
          if (type == KING && !(this._kings[color] == EMPTY || this._kings[color] == sq)) {
            return false;
          }
          const currentPieceOnSquare = this._board[sq];
          if (currentPieceOnSquare && currentPieceOnSquare.type === KING) {
            this._kings[currentPieceOnSquare.color] = EMPTY;
          }
          this._set(sq, { type, color });
          if (type === KING) {
            this._kings[color] = sq;
          }
          return true;
        }
        _clear(sq) {
          this._hash ^= this._pieceKey(sq);
          delete this._board[sq];
        }
        remove(square) {
          const piece = this.get(square);
          this._clear(Ox88[square]);
          if (piece && piece.type === KING) {
            this._kings[piece.color] = EMPTY;
          }
          this._updateCastlingRights();
          this._updateEnPassantSquare();
          this._updateSetup(this.fen());
          return piece;
        }
        _updateCastlingRights() {
          this._hash ^= this._castlingKey();
          const whiteKingInPlace = this._board[Ox88.e1]?.type === KING && this._board[Ox88.e1]?.color === WHITE;
          const blackKingInPlace = this._board[Ox88.e8]?.type === KING && this._board[Ox88.e8]?.color === BLACK;
          if (!whiteKingInPlace || this._board[Ox88.a1]?.type !== ROOK || this._board[Ox88.a1]?.color !== WHITE) {
            this._castling.w &= -65;
          }
          if (!whiteKingInPlace || this._board[Ox88.h1]?.type !== ROOK || this._board[Ox88.h1]?.color !== WHITE) {
            this._castling.w &= -33;
          }
          if (!blackKingInPlace || this._board[Ox88.a8]?.type !== ROOK || this._board[Ox88.a8]?.color !== BLACK) {
            this._castling.b &= -65;
          }
          if (!blackKingInPlace || this._board[Ox88.h8]?.type !== ROOK || this._board[Ox88.h8]?.color !== BLACK) {
            this._castling.b &= -33;
          }
          this._hash ^= this._castlingKey();
        }
        _updateEnPassantSquare() {
          if (this._epSquare === EMPTY) {
            return;
          }
          const startSquare = this._epSquare + (this._turn === WHITE ? -16 : 16);
          const currentSquare = this._epSquare + (this._turn === WHITE ? 16 : -16);
          const attackers = [currentSquare + 1, currentSquare - 1];
          if (this._board[startSquare] !== null || this._board[this._epSquare] !== null || this._board[currentSquare]?.color !== swapColor(this._turn) || this._board[currentSquare]?.type !== PAWN) {
            this._hash ^= this._epKey();
            this._epSquare = EMPTY;
            return;
          }
          const canCapture = (square) => !(square & 136) && this._board[square]?.color === this._turn && this._board[square]?.type === PAWN;
          if (!attackers.some(canCapture)) {
            this._hash ^= this._epKey();
            this._epSquare = EMPTY;
          }
        }
        _attacked(color, square, verbose) {
          const attackers = [];
          for (let i = Ox88.a8; i <= Ox88.h1; i++) {
            if (i & 136) {
              i += 7;
              continue;
            }
            if (this._board[i] === void 0 || this._board[i].color !== color) {
              continue;
            }
            const piece = this._board[i];
            const difference = i - square;
            if (difference === 0) {
              continue;
            }
            const index = difference + 119;
            if (ATTACKS[index] & PIECE_MASKS[piece.type]) {
              if (piece.type === PAWN) {
                if (difference > 0 && piece.color === WHITE || difference <= 0 && piece.color === BLACK) {
                  if (!verbose) {
                    return true;
                  } else {
                    attackers.push(algebraic(i));
                  }
                }
                continue;
              }
              if (piece.type === "n" || piece.type === "k") {
                if (!verbose) {
                  return true;
                } else {
                  attackers.push(algebraic(i));
                  continue;
                }
              }
              const offset = RAYS[index];
              let j = i + offset;
              let blocked = false;
              while (j !== square) {
                if (this._board[j] != null) {
                  blocked = true;
                  break;
                }
                j += offset;
              }
              if (!blocked) {
                if (!verbose) {
                  return true;
                } else {
                  attackers.push(algebraic(i));
                  continue;
                }
              }
            }
          }
          if (verbose) {
            return attackers;
          } else {
            return false;
          }
        }
        attackers(square, attackedBy) {
          if (!attackedBy) {
            return this._attacked(this._turn, Ox88[square], true);
          } else {
            return this._attacked(attackedBy, Ox88[square], true);
          }
        }
        _isKingAttacked(color) {
          const square = this._kings[color];
          return square === -1 ? false : this._attacked(swapColor(color), square);
        }
        hash() {
          return this._hash.toString(16);
        }
        isAttacked(square, attackedBy) {
          return this._attacked(attackedBy, Ox88[square]);
        }
        isCheck() {
          return this._isKingAttacked(this._turn);
        }
        inCheck() {
          return this.isCheck();
        }
        isCheckmate() {
          return this.isCheck() && this._moves().length === 0;
        }
        isStalemate() {
          return !this.isCheck() && this._moves().length === 0;
        }
        isInsufficientMaterial() {
          const pieces = {
            b: 0,
            n: 0,
            r: 0,
            q: 0,
            k: 0,
            p: 0
          };
          const bishops = [];
          let numPieces = 0;
          let squareColor = 0;
          for (let i = Ox88.a8; i <= Ox88.h1; i++) {
            squareColor = (squareColor + 1) % 2;
            if (i & 136) {
              i += 7;
              continue;
            }
            const piece = this._board[i];
            if (piece) {
              pieces[piece.type] = piece.type in pieces ? pieces[piece.type] + 1 : 1;
              if (piece.type === BISHOP) {
                bishops.push(squareColor);
              }
              numPieces++;
            }
          }
          if (numPieces === 2) {
            return true;
          } else if (
            // k vs. kn .... or .... k vs. kb
            numPieces === 3 && (pieces[BISHOP] === 1 || pieces[KNIGHT] === 1)
          ) {
            return true;
          } else if (numPieces === pieces[BISHOP] + 2) {
            let sum = 0;
            const len = bishops.length;
            for (let i = 0; i < len; i++) {
              sum += bishops[i];
            }
            if (sum === 0 || sum === len) {
              return true;
            }
          }
          return false;
        }
        isThreefoldRepetition() {
          return this._getPositionCount(this._hash) >= 3;
        }
        isDrawByFiftyMoves() {
          return this._halfMoves >= 100;
        }
        isDraw() {
          return this.isDrawByFiftyMoves() || this.isStalemate() || this.isInsufficientMaterial() || this.isThreefoldRepetition();
        }
        isGameOver() {
          return this.isCheckmate() || this.isDraw();
        }
        moves({ verbose = false, square = void 0, piece = void 0 } = {}) {
          const moves = this._moves({ square, piece });
          if (verbose) {
            return moves.map((move) => new Move(this, move));
          } else {
            return moves.map((move) => this._moveToSan(move, moves));
          }
        }
        _moves({ legal = true, piece = void 0, square = void 0 } = {}) {
          const forSquare = square ? square.toLowerCase() : void 0;
          const forPiece = piece?.toLowerCase();
          const moves = [];
          const us = this._turn;
          const them = swapColor(us);
          let firstSquare = Ox88.a8;
          let lastSquare = Ox88.h1;
          let singleSquare = false;
          if (forSquare) {
            if (!(forSquare in Ox88)) {
              return [];
            } else {
              firstSquare = lastSquare = Ox88[forSquare];
              singleSquare = true;
            }
          }
          for (let from = firstSquare; from <= lastSquare; from++) {
            if (from & 136) {
              from += 7;
              continue;
            }
            if (!this._board[from] || this._board[from].color === them) {
              continue;
            }
            const { type } = this._board[from];
            let to;
            if (type === PAWN) {
              if (forPiece && forPiece !== type)
                continue;
              to = from + PAWN_OFFSETS[us][0];
              if (!this._board[to]) {
                addMove(moves, us, from, to, PAWN);
                to = from + PAWN_OFFSETS[us][1];
                if (SECOND_RANK[us] === rank(from) && !this._board[to]) {
                  addMove(moves, us, from, to, PAWN, void 0, BITS.BIG_PAWN);
                }
              }
              for (let j = 2; j < 4; j++) {
                to = from + PAWN_OFFSETS[us][j];
                if (to & 136)
                  continue;
                if (this._board[to]?.color === them) {
                  addMove(moves, us, from, to, PAWN, this._board[to].type, BITS.CAPTURE);
                } else if (to === this._epSquare) {
                  addMove(moves, us, from, to, PAWN, PAWN, BITS.EP_CAPTURE);
                }
              }
            } else {
              if (forPiece && forPiece !== type)
                continue;
              for (let j = 0, len = PIECE_OFFSETS[type].length; j < len; j++) {
                const offset = PIECE_OFFSETS[type][j];
                to = from;
                while (true) {
                  to += offset;
                  if (to & 136)
                    break;
                  if (!this._board[to]) {
                    addMove(moves, us, from, to, type);
                  } else {
                    if (this._board[to].color === us)
                      break;
                    addMove(moves, us, from, to, type, this._board[to].type, BITS.CAPTURE);
                    break;
                  }
                  if (type === KNIGHT || type === KING)
                    break;
                }
              }
            }
          }
          if (forPiece === void 0 || forPiece === KING) {
            if (!singleSquare || lastSquare === this._kings[us]) {
              if (this._castling[us] & BITS.KSIDE_CASTLE) {
                const castlingFrom = this._kings[us];
                const castlingTo = castlingFrom + 2;
                if (!this._board[castlingFrom + 1] && !this._board[castlingTo] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom + 1) && !this._attacked(them, castlingTo)) {
                  addMove(moves, us, this._kings[us], castlingTo, KING, void 0, BITS.KSIDE_CASTLE);
                }
              }
              if (this._castling[us] & BITS.QSIDE_CASTLE) {
                const castlingFrom = this._kings[us];
                const castlingTo = castlingFrom - 2;
                if (!this._board[castlingFrom - 1] && !this._board[castlingFrom - 2] && !this._board[castlingFrom - 3] && !this._attacked(them, this._kings[us]) && !this._attacked(them, castlingFrom - 1) && !this._attacked(them, castlingTo)) {
                  addMove(moves, us, this._kings[us], castlingTo, KING, void 0, BITS.QSIDE_CASTLE);
                }
              }
            }
          }
          if (!legal || this._kings[us] === -1) {
            return moves;
          }
          const legalMoves = [];
          for (let i = 0, len = moves.length; i < len; i++) {
            this._makeMove(moves[i]);
            if (!this._isKingAttacked(us)) {
              legalMoves.push(moves[i]);
            }
            this._undoMove();
          }
          return legalMoves;
        }
        move(move, { strict = false } = {}) {
          let moveObj = null;
          if (typeof move === "string") {
            moveObj = this._moveFromSan(move, strict);
          } else if (move === null) {
            moveObj = this._moveFromSan(SAN_NULLMOVE, strict);
          } else if (typeof move === "object") {
            const moves = this._moves();
            for (let i = 0, len = moves.length; i < len; i++) {
              if (move.from === algebraic(moves[i].from) && move.to === algebraic(moves[i].to) && (!("promotion" in moves[i]) || move.promotion === moves[i].promotion)) {
                moveObj = moves[i];
                break;
              }
            }
          }
          if (!moveObj) {
            if (typeof move === "string") {
              throw new Error(`Invalid move: ${move}`);
            } else {
              throw new Error(`Invalid move: ${JSON.stringify(move)}`);
            }
          }
          if (this.isCheck() && moveObj.flags & BITS.NULL_MOVE) {
            throw new Error("Null move not allowed when in check");
          }
          const prettyMove = new Move(this, moveObj);
          this._makeMove(moveObj);
          this._incPositionCount();
          return prettyMove;
        }
        _push(move) {
          this._history.push({
            move,
            kings: { b: this._kings.b, w: this._kings.w },
            turn: this._turn,
            castling: { b: this._castling.b, w: this._castling.w },
            epSquare: this._epSquare,
            halfMoves: this._halfMoves,
            moveNumber: this._moveNumber
          });
        }
        _movePiece(from, to) {
          this._hash ^= this._pieceKey(from);
          this._board[to] = this._board[from];
          delete this._board[from];
          this._hash ^= this._pieceKey(to);
        }
        _makeMove(move) {
          const us = this._turn;
          const them = swapColor(us);
          this._push(move);
          if (move.flags & BITS.NULL_MOVE) {
            if (us === BLACK) {
              this._moveNumber++;
            }
            this._halfMoves++;
            this._turn = them;
            this._epSquare = EMPTY;
            return;
          }
          this._hash ^= this._epKey();
          this._hash ^= this._castlingKey();
          if (move.captured) {
            this._hash ^= this._pieceKey(move.to);
          }
          this._movePiece(move.from, move.to);
          if (move.flags & BITS.EP_CAPTURE) {
            if (this._turn === BLACK) {
              this._clear(move.to - 16);
            } else {
              this._clear(move.to + 16);
            }
          }
          if (move.promotion) {
            this._clear(move.to);
            this._set(move.to, { type: move.promotion, color: us });
          }
          if (this._board[move.to].type === KING) {
            this._kings[us] = move.to;
            if (move.flags & BITS.KSIDE_CASTLE) {
              const castlingTo = move.to - 1;
              const castlingFrom = move.to + 1;
              this._movePiece(castlingFrom, castlingTo);
            } else if (move.flags & BITS.QSIDE_CASTLE) {
              const castlingTo = move.to + 1;
              const castlingFrom = move.to - 2;
              this._movePiece(castlingFrom, castlingTo);
            }
            this._castling[us] = 0;
          }
          if (this._castling[us]) {
            for (let i = 0, len = ROOKS[us].length; i < len; i++) {
              if (move.from === ROOKS[us][i].square && this._castling[us] & ROOKS[us][i].flag) {
                this._castling[us] ^= ROOKS[us][i].flag;
                break;
              }
            }
          }
          if (this._castling[them]) {
            for (let i = 0, len = ROOKS[them].length; i < len; i++) {
              if (move.to === ROOKS[them][i].square && this._castling[them] & ROOKS[them][i].flag) {
                this._castling[them] ^= ROOKS[them][i].flag;
                break;
              }
            }
          }
          this._hash ^= this._castlingKey();
          if (move.flags & BITS.BIG_PAWN) {
            let epSquare;
            if (us === BLACK) {
              epSquare = move.to - 16;
            } else {
              epSquare = move.to + 16;
            }
            if (!(move.to - 1 & 136) && this._board[move.to - 1]?.type === PAWN && this._board[move.to - 1]?.color === them || !(move.to + 1 & 136) && this._board[move.to + 1]?.type === PAWN && this._board[move.to + 1]?.color === them) {
              this._epSquare = epSquare;
              this._hash ^= this._epKey();
            } else {
              this._epSquare = EMPTY;
            }
          } else {
            this._epSquare = EMPTY;
          }
          if (move.piece === PAWN) {
            this._halfMoves = 0;
          } else if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
            this._halfMoves = 0;
          } else {
            this._halfMoves++;
          }
          if (us === BLACK) {
            this._moveNumber++;
          }
          this._turn = them;
          this._hash ^= SIDE_KEY;
        }
        undo() {
          const hash = this._hash;
          const move = this._undoMove();
          if (move) {
            const prettyMove = new Move(this, move);
            this._decPositionCount(hash);
            return prettyMove;
          }
          return null;
        }
        _undoMove() {
          const old = this._history.pop();
          if (old === void 0) {
            return null;
          }
          this._hash ^= this._epKey();
          this._hash ^= this._castlingKey();
          const move = old.move;
          this._kings = old.kings;
          this._turn = old.turn;
          this._castling = old.castling;
          this._epSquare = old.epSquare;
          this._halfMoves = old.halfMoves;
          this._moveNumber = old.moveNumber;
          this._hash ^= this._epKey();
          this._hash ^= this._castlingKey();
          this._hash ^= SIDE_KEY;
          const us = this._turn;
          const them = swapColor(us);
          if (move.flags & BITS.NULL_MOVE) {
            return move;
          }
          this._movePiece(move.to, move.from);
          if (move.piece) {
            this._clear(move.from);
            this._set(move.from, { type: move.piece, color: us });
          }
          if (move.captured) {
            if (move.flags & BITS.EP_CAPTURE) {
              let index;
              if (us === BLACK) {
                index = move.to - 16;
              } else {
                index = move.to + 16;
              }
              this._set(index, { type: PAWN, color: them });
            } else {
              this._set(move.to, { type: move.captured, color: them });
            }
          }
          if (move.flags & (BITS.KSIDE_CASTLE | BITS.QSIDE_CASTLE)) {
            let castlingTo, castlingFrom;
            if (move.flags & BITS.KSIDE_CASTLE) {
              castlingTo = move.to + 1;
              castlingFrom = move.to - 1;
            } else {
              castlingTo = move.to - 2;
              castlingFrom = move.to + 1;
            }
            this._movePiece(castlingFrom, castlingTo);
          }
          return move;
        }
        pgn({ newline = "\n", maxWidth = 0 } = {}) {
          const result = [];
          let headerExists = false;
          for (const i in this._header) {
            const headerTag = this._header[i];
            if (headerTag)
              result.push(`[${i} "${this._header[i]}"]` + newline);
            headerExists = true;
          }
          if (headerExists && this._history.length) {
            result.push(newline);
          }
          const appendComment = (moveString2) => {
            const comment = this._comments[this.fen()];
            if (typeof comment !== "undefined") {
              const delimiter = moveString2.length > 0 ? " " : "";
              moveString2 = `${moveString2}${delimiter}{${comment}}`;
            }
            return moveString2;
          };
          const reversedHistory = [];
          while (this._history.length > 0) {
            reversedHistory.push(this._undoMove());
          }
          const moves = [];
          let moveString = "";
          if (reversedHistory.length === 0) {
            moves.push(appendComment(""));
          }
          while (reversedHistory.length > 0) {
            moveString = appendComment(moveString);
            const move = reversedHistory.pop();
            if (!move) {
              break;
            }
            if (!this._history.length && move.color === "b") {
              const prefix = `${this._moveNumber}. ...`;
              moveString = moveString ? `${moveString} ${prefix}` : prefix;
            } else if (move.color === "w") {
              if (moveString.length) {
                moves.push(moveString);
              }
              moveString = this._moveNumber + ".";
            }
            moveString = moveString + " " + this._moveToSan(move, this._moves({ legal: true }));
            this._makeMove(move);
          }
          if (moveString.length) {
            moves.push(appendComment(moveString));
          }
          moves.push(this._header.Result || "*");
          if (maxWidth === 0) {
            return result.join("") + moves.join(" ");
          }
          const strip = function() {
            if (result.length > 0 && result[result.length - 1] === " ") {
              result.pop();
              return true;
            }
            return false;
          };
          const wrapComment = function(width, move) {
            for (const token of move.split(" ")) {
              if (!token) {
                continue;
              }
              if (width + token.length > maxWidth) {
                while (strip()) {
                  width--;
                }
                result.push(newline);
                width = 0;
              }
              result.push(token);
              width += token.length;
              result.push(" ");
              width++;
            }
            if (strip()) {
              width--;
            }
            return width;
          };
          let currentWidth = 0;
          for (let i = 0; i < moves.length; i++) {
            if (currentWidth + moves[i].length > maxWidth) {
              if (moves[i].includes("{")) {
                currentWidth = wrapComment(currentWidth, moves[i]);
                continue;
              }
            }
            if (currentWidth + moves[i].length > maxWidth && i !== 0) {
              if (result[result.length - 1] === " ") {
                result.pop();
              }
              result.push(newline);
              currentWidth = 0;
            } else if (i !== 0) {
              result.push(" ");
              currentWidth++;
            }
            result.push(moves[i]);
            currentWidth += moves[i].length;
          }
          return result.join("");
        }
        /**
         * @deprecated Use `setHeader` and `getHeaders` instead. This method will return null header tags (which is not what you want)
         */
        header(...args) {
          for (let i = 0; i < args.length; i += 2) {
            if (typeof args[i] === "string" && typeof args[i + 1] === "string") {
              this._header[args[i]] = args[i + 1];
            }
          }
          return this._header;
        }
        // TODO: value validation per spec
        setHeader(key, value) {
          this._header[key] = value ?? SEVEN_TAG_ROSTER[key] ?? null;
          return this.getHeaders();
        }
        removeHeader(key) {
          if (key in this._header) {
            this._header[key] = SEVEN_TAG_ROSTER[key] || null;
            return true;
          }
          return false;
        }
        // return only non-null headers (omit placemarker nulls)
        getHeaders() {
          const nonNullHeaders = {};
          for (const [key, value] of Object.entries(this._header)) {
            if (value !== null) {
              nonNullHeaders[key] = value;
            }
          }
          return nonNullHeaders;
        }
        loadPgn(pgn2, { strict = false, newlineChar = "\r?\n" } = {}) {
          if (newlineChar !== "\r?\n") {
            pgn2 = pgn2.replace(new RegExp(newlineChar, "g"), "\n");
          }
          const parsedPgn = peg$parse(pgn2);
          this.reset();
          const headers = parsedPgn.headers;
          let fen = "";
          for (const key in headers) {
            if (key.toLowerCase() === "fen") {
              fen = headers[key];
            }
            this.header(key, headers[key]);
          }
          if (!strict) {
            if (fen) {
              this.load(fen, { preserveHeaders: true });
            }
          } else {
            if (headers["SetUp"] === "1") {
              if (!("FEN" in headers)) {
                throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");
              }
              this.load(headers["FEN"], { preserveHeaders: true });
            }
          }
          let node2 = parsedPgn.root;
          while (node2) {
            if (node2.move) {
              const move = this._moveFromSan(node2.move, strict);
              if (move == null) {
                throw new Error(`Invalid move in PGN: ${node2.move}`);
              } else {
                this._makeMove(move);
                this._incPositionCount();
              }
            }
            if (node2.comment !== void 0) {
              this._comments[this.fen()] = node2.comment;
            }
            node2 = node2.variations[0];
          }
          const result = parsedPgn.result;
          if (result && Object.keys(this._header).length && this._header["Result"] !== result) {
            this.setHeader("Result", result);
          }
        }
        /*
         * Convert a move from 0x88 coordinates to Standard Algebraic Notation
         * (SAN)
         *
         * @param {boolean} strict Use the strict SAN parser. It will throw errors
         * on overly disambiguated moves (see below):
         *
         * r1bqkbnr/ppp2ppp/2n5/1B1pP3/4P3/8/PPPP2PP/RNBQK1NR b KQkq - 2 4
         * 4. ... Nge7 is overly disambiguated because the knight on c6 is pinned
         * 4. ... Ne7 is technically the valid SAN
         */
        _moveToSan(move, moves) {
          let output = "";
          if (move.flags & BITS.KSIDE_CASTLE) {
            output = "O-O";
          } else if (move.flags & BITS.QSIDE_CASTLE) {
            output = "O-O-O";
          } else if (move.flags & BITS.NULL_MOVE) {
            return SAN_NULLMOVE;
          } else {
            if (move.piece !== PAWN) {
              const disambiguator = getDisambiguator(move, moves);
              output += move.piece.toUpperCase() + disambiguator;
            }
            if (move.flags & (BITS.CAPTURE | BITS.EP_CAPTURE)) {
              if (move.piece === PAWN) {
                output += algebraic(move.from)[0];
              }
              output += "x";
            }
            output += algebraic(move.to);
            if (move.promotion) {
              output += "=" + move.promotion.toUpperCase();
            }
          }
          this._makeMove(move);
          if (this.isCheck()) {
            if (this.isCheckmate()) {
              output += "#";
            } else {
              output += "+";
            }
          }
          this._undoMove();
          return output;
        }
        // convert a move from Standard Algebraic Notation (SAN) to 0x88 coordinates
        _moveFromSan(move, strict = false) {
          let cleanMove = strippedSan(move);
          if (!strict) {
            if (cleanMove === "0-0") {
              cleanMove = "O-O";
            } else if (cleanMove === "0-0-0") {
              cleanMove = "O-O-O";
            }
          }
          if (cleanMove == SAN_NULLMOVE) {
            const res = {
              color: this._turn,
              from: 0,
              to: 0,
              piece: "k",
              flags: BITS.NULL_MOVE
            };
            return res;
          }
          let pieceType = inferPieceType(cleanMove);
          let moves = this._moves({ legal: true, piece: pieceType });
          for (let i = 0, len = moves.length; i < len; i++) {
            if (cleanMove === strippedSan(this._moveToSan(moves[i], moves))) {
              return moves[i];
            }
          }
          if (strict) {
            return null;
          }
          let piece = void 0;
          let matches = void 0;
          let from = void 0;
          let to = void 0;
          let promotion = void 0;
          let overlyDisambiguated = false;
          matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/);
          if (matches) {
            piece = matches[1];
            from = matches[2];
            to = matches[3];
            promotion = matches[4];
            if (from.length == 1) {
              overlyDisambiguated = true;
            }
          } else {
            matches = cleanMove.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/);
            if (matches) {
              piece = matches[1];
              from = matches[2];
              to = matches[3];
              promotion = matches[4];
              if (from.length == 1) {
                overlyDisambiguated = true;
              }
            }
          }
          pieceType = inferPieceType(cleanMove);
          moves = this._moves({
            legal: true,
            piece: piece ? piece : pieceType
          });
          if (!to) {
            return null;
          }
          for (let i = 0, len = moves.length; i < len; i++) {
            if (!from) {
              if (cleanMove === strippedSan(this._moveToSan(moves[i], moves)).replace("x", "")) {
                return moves[i];
              }
            } else if ((!piece || piece.toLowerCase() == moves[i].piece) && Ox88[from] == moves[i].from && Ox88[to] == moves[i].to && (!promotion || promotion.toLowerCase() == moves[i].promotion)) {
              return moves[i];
            } else if (overlyDisambiguated) {
              const square = algebraic(moves[i].from);
              if ((!piece || piece.toLowerCase() == moves[i].piece) && Ox88[to] == moves[i].to && (from == square[0] || from == square[1]) && (!promotion || promotion.toLowerCase() == moves[i].promotion)) {
                return moves[i];
              }
            }
          }
          return null;
        }
        ascii() {
          let s = "   +------------------------+\n";
          for (let i = Ox88.a8; i <= Ox88.h1; i++) {
            if (file(i) === 0) {
              s += " " + "87654321"[rank(i)] + " |";
            }
            if (this._board[i]) {
              const piece = this._board[i].type;
              const color = this._board[i].color;
              const symbol = color === WHITE ? piece.toUpperCase() : piece.toLowerCase();
              s += " " + symbol + " ";
            } else {
              s += " . ";
            }
            if (i + 1 & 136) {
              s += "|\n";
              i += 8;
            }
          }
          s += "   +------------------------+\n";
          s += "     a  b  c  d  e  f  g  h";
          return s;
        }
        perft(depth) {
          const moves = this._moves({ legal: false });
          let nodes = 0;
          const color = this._turn;
          for (let i = 0, len = moves.length; i < len; i++) {
            this._makeMove(moves[i]);
            if (!this._isKingAttacked(color)) {
              if (depth - 1 > 0) {
                nodes += this.perft(depth - 1);
              } else {
                nodes++;
              }
            }
            this._undoMove();
          }
          return nodes;
        }
        setTurn(color) {
          if (this._turn == color) {
            return false;
          }
          this.move("--");
          return true;
        }
        turn() {
          return this._turn;
        }
        board() {
          const output = [];
          let row = [];
          for (let i = Ox88.a8; i <= Ox88.h1; i++) {
            if (this._board[i] == null) {
              row.push(null);
            } else {
              row.push({
                square: algebraic(i),
                type: this._board[i].type,
                color: this._board[i].color
              });
            }
            if (i + 1 & 136) {
              output.push(row);
              row = [];
              i += 8;
            }
          }
          return output;
        }
        squareColor(square) {
          if (square in Ox88) {
            const sq = Ox88[square];
            return (rank(sq) + file(sq)) % 2 === 0 ? "light" : "dark";
          }
          return null;
        }
        history({ verbose = false } = {}) {
          const reversedHistory = [];
          const moveHistory = [];
          while (this._history.length > 0) {
            reversedHistory.push(this._undoMove());
          }
          while (true) {
            const move = reversedHistory.pop();
            if (!move) {
              break;
            }
            if (verbose) {
              moveHistory.push(new Move(this, move));
            } else {
              moveHistory.push(this._moveToSan(move, this._moves()));
            }
            this._makeMove(move);
          }
          return moveHistory;
        }
        /*
         * Keeps track of position occurrence counts for the purpose of repetition
         * checking. Old positions are removed from the map if their counts are reduced to 0.
         */
        _getPositionCount(hash) {
          return this._positionCount.get(hash) ?? 0;
        }
        _incPositionCount() {
          this._positionCount.set(this._hash, (this._positionCount.get(this._hash) ?? 0) + 1);
        }
        _decPositionCount(hash) {
          const currentCount = this._positionCount.get(hash) ?? 0;
          if (currentCount === 1) {
            this._positionCount.delete(hash);
          } else {
            this._positionCount.set(hash, currentCount - 1);
          }
        }
        _pruneComments() {
          const reversedHistory = [];
          const currentComments = {};
          const copyComment = (fen) => {
            if (fen in this._comments) {
              currentComments[fen] = this._comments[fen];
            }
          };
          while (this._history.length > 0) {
            reversedHistory.push(this._undoMove());
          }
          copyComment(this.fen());
          while (true) {
            const move = reversedHistory.pop();
            if (!move) {
              break;
            }
            this._makeMove(move);
            copyComment(this.fen());
          }
          this._comments = currentComments;
        }
        getComment() {
          return this._comments[this.fen()];
        }
        setComment(comment) {
          this._comments[this.fen()] = comment.replace("{", "[").replace("}", "]");
        }
        /**
         * @deprecated Renamed to `removeComment` for consistency
         */
        deleteComment() {
          return this.removeComment();
        }
        removeComment() {
          const comment = this._comments[this.fen()];
          delete this._comments[this.fen()];
          return comment;
        }
        getComments() {
          this._pruneComments();
          return Object.keys(this._comments).map((fen) => {
            return { fen, comment: this._comments[fen] };
          });
        }
        /**
         * @deprecated Renamed to `removeComments` for consistency
         */
        deleteComments() {
          return this.removeComments();
        }
        removeComments() {
          this._pruneComments();
          return Object.keys(this._comments).map((fen) => {
            const comment = this._comments[fen];
            delete this._comments[fen];
            return { fen, comment };
          });
        }
        setCastlingRights(color, rights) {
          for (const side of [KING, QUEEN]) {
            if (rights[side] !== void 0) {
              if (rights[side]) {
                this._castling[color] |= SIDES[side];
              } else {
                this._castling[color] &= ~SIDES[side];
              }
            }
          }
          this._updateCastlingRights();
          const result = this.getCastlingRights(color);
          return (rights[KING] === void 0 || rights[KING] === result[KING]) && (rights[QUEEN] === void 0 || rights[QUEEN] === result[QUEEN]);
        }
        getCastlingRights(color) {
          return {
            [KING]: (this._castling[color] & SIDES[KING]) !== 0,
            [QUEEN]: (this._castling[color] & SIDES[QUEEN]) !== 0
          };
        }
        moveNumber() {
          return this._moveNumber;
        }
      };
    }
  });

  // node_modules/lucide/dist/esm/defaultAttributes.mjs
  var defaultAttributes;
  var init_defaultAttributes = __esm({
    "node_modules/lucide/dist/esm/defaultAttributes.mjs"() {
      defaultAttributes = {
        xmlns: "http://www.w3.org/2000/svg",
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 2,
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      };
    }
  });

  // node_modules/lucide/dist/esm/createElement.mjs
  var createSVGElement, createElement;
  var init_createElement = __esm({
    "node_modules/lucide/dist/esm/createElement.mjs"() {
      init_defaultAttributes();
      createSVGElement = ([tag, attrs, children]) => {
        const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
        Object.keys(attrs).forEach((name) => {
          element.setAttribute(name, String(attrs[name]));
        });
        if (children?.length) {
          children.forEach((child) => {
            const childElement = createSVGElement(child);
            element.appendChild(childElement);
          });
        }
        return element;
      };
      createElement = (iconNode, customAttrs = {}) => {
        const tag = "svg";
        const attrs = {
          ...defaultAttributes,
          ...customAttrs
        };
        return createSVGElement([tag, attrs, iconNode]);
      };
    }
  });

  // node_modules/lucide/dist/esm/icons/book-open.mjs
  var BookOpen;
  var init_book_open = __esm({
    "node_modules/lucide/dist/esm/icons/book-open.mjs"() {
      BookOpen = [
        ["path", { d: "M12 5v16" }],
        [
          "path",
          {
            d: "M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"
          }
        ]
      ];
    }
  });

  // node_modules/lucide/dist/esm/icons/carets-to-axis-dashed-vertical.mjs
  var CaretsToAxisDashedVertical;
  var init_carets_to_axis_dashed_vertical = __esm({
    "node_modules/lucide/dist/esm/icons/carets-to-axis-dashed-vertical.mjs"() {
      CaretsToAxisDashedVertical = [
        ["path", { d: "M12 14v2" }],
        ["path", { d: "M12 20v2" }],
        ["path", { d: "M12 2v2" }],
        ["path", { d: "M12 8v2" }],
        [
          "path",
          {
            d: "M20.288 16.703A1 1 0 0 0 22 16V8a1 1 0 0 0-1.712-.703l-3.99 3.991a1 1 0 0 0-.001 1.424z"
          }
        ],
        [
          "path",
          { d: "M3.712 16.703A1 1 0 0 1 2 16V8a1 1 0 0 1 1.712-.703l3.99 3.991a1 1 0 0 1 .001 1.424z" }
        ]
      ];
    }
  });

  // node_modules/lucide/dist/esm/icons/chart-no-axes-combined.mjs
  var ChartNoAxesCombined;
  var init_chart_no_axes_combined = __esm({
    "node_modules/lucide/dist/esm/icons/chart-no-axes-combined.mjs"() {
      ChartNoAxesCombined = [
        ["path", { d: "M12 16v5" }],
        ["path", { d: "M16 14.639V21" }],
        ["path", { d: "M20 10.656V21" }],
        ["path", { d: "m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" }],
        ["path", { d: "M4 18.463V21" }],
        ["path", { d: "M8 14.656V21" }]
      ];
    }
  });

  // node_modules/lucide/dist/esm/icons/chevron-left.mjs
  var ChevronLeft;
  var init_chevron_left = __esm({
    "node_modules/lucide/dist/esm/icons/chevron-left.mjs"() {
      ChevronLeft = [["path", { d: "m15 18-6-6 6-6" }]];
    }
  });

  // node_modules/lucide/dist/esm/icons/chevron-right.mjs
  var ChevronRight;
  var init_chevron_right = __esm({
    "node_modules/lucide/dist/esm/icons/chevron-right.mjs"() {
      ChevronRight = [["path", { d: "m9 18 6-6-6-6" }]];
    }
  });

  // node_modules/lucide/dist/esm/icons/chevrons-left.mjs
  var ChevronsLeft;
  var init_chevrons_left = __esm({
    "node_modules/lucide/dist/esm/icons/chevrons-left.mjs"() {
      ChevronsLeft = [
        ["path", { d: "m11 17-5-5 5-5" }],
        ["path", { d: "m18 17-5-5 5-5" }]
      ];
    }
  });

  // node_modules/lucide/dist/esm/icons/chevrons-right.mjs
  var ChevronsRight;
  var init_chevrons_right = __esm({
    "node_modules/lucide/dist/esm/icons/chevrons-right.mjs"() {
      ChevronsRight = [
        ["path", { d: "m6 17 5-5-5-5" }],
        ["path", { d: "m13 17 5-5-5-5" }]
      ];
    }
  });

  // node_modules/lucide/dist/esm/icons/maximize.mjs
  var Maximize;
  var init_maximize = __esm({
    "node_modules/lucide/dist/esm/icons/maximize.mjs"() {
      Maximize = [
        ["path", { d: "M8 3H5a2 2 0 0 0-2 2v3" }],
        ["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3" }],
        ["path", { d: "M3 16v3a2 2 0 0 0 2 2h3" }],
        ["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3" }]
      ];
    }
  });

  // node_modules/lucide/dist/esm/icons/plus.mjs
  var Plus;
  var init_plus = __esm({
    "node_modules/lucide/dist/esm/icons/plus.mjs"() {
      Plus = [
        ["path", { d: "M5 12h14" }],
        ["path", { d: "M12 5v14" }]
      ];
    }
  });

  // node_modules/lucide/dist/esm/icons/rotate-ccw-clock.mjs
  var RotateCcwClock;
  var init_rotate_ccw_clock = __esm({
    "node_modules/lucide/dist/esm/icons/rotate-ccw-clock.mjs"() {
      RotateCcwClock = [
        ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }],
        ["path", { d: "M3 3v5h5" }],
        ["path", { d: "M12 7v5l4 2" }]
      ];
    }
  });

  // node_modules/lucide/dist/esm/icons/rotate-ccw.mjs
  var RotateCcw;
  var init_rotate_ccw = __esm({
    "node_modules/lucide/dist/esm/icons/rotate-ccw.mjs"() {
      RotateCcw = [
        ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }],
        ["path", { d: "M3 3v5h5" }]
      ];
    }
  });

  // node_modules/lucide/dist/esm/icons/settings.mjs
  var Settings;
  var init_settings = __esm({
    "node_modules/lucide/dist/esm/icons/settings.mjs"() {
      Settings = [
        [
          "path",
          {
            d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"
          }
        ],
        ["circle", { cx: "12", cy: "12", r: "3" }]
      ];
    }
  });

  // node_modules/lucide/dist/esm/icons/target.mjs
  var Target;
  var init_target = __esm({
    "node_modules/lucide/dist/esm/icons/target.mjs"() {
      Target = [
        ["circle", { cx: "12", cy: "12", r: "10" }],
        ["circle", { cx: "12", cy: "12", r: "6" }],
        ["circle", { cx: "12", cy: "12", r: "2" }]
      ];
    }
  });

  // node_modules/lucide/dist/esm/icons/upload.mjs
  var Upload;
  var init_upload = __esm({
    "node_modules/lucide/dist/esm/icons/upload.mjs"() {
      Upload = [
        ["path", { d: "M12 3v12" }],
        ["path", { d: "m17 8-5-5-5 5" }],
        ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }]
      ];
    }
  });

  // node_modules/lucide/dist/esm/icons/x.mjs
  var X;
  var init_x = __esm({
    "node_modules/lucide/dist/esm/icons/x.mjs"() {
      X = [
        ["path", { d: "M18 6 6 18" }],
        ["path", { d: "m6 6 12 12" }]
      ];
    }
  });

  // node_modules/lucide/dist/esm/lucide.mjs
  var init_lucide = __esm({
    "node_modules/lucide/dist/esm/lucide.mjs"() {
      init_createElement();
      init_book_open();
      init_carets_to_axis_dashed_vertical();
      init_chart_no_axes_combined();
      init_chevron_left();
      init_chevron_right();
      init_chevrons_left();
      init_chevrons_right();
      init_maximize();
      init_plus();
      init_rotate_ccw_clock();
      init_rotate_ccw();
      init_settings();
      init_target();
      init_upload();
      init_x();
    }
  });

  // studio.js
  var require_studio = __commonJS({
    "studio.js"() {
      init_chess();
      init_lucide();
      var $ = (id) => document.getElementById(id);
      var modal = $("modal");
      var demo = '[White "Opera Game \xB7 Morphy"]\n[Black "Duke & Count"]\n[Result "1-0"]\n\n1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0';
      var icon = (x) => createElement(x).outerHTML;
      var esc = (s2) => String(s2 ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
      var btn = (action, label, cls = "", title = "") => '<button data-act="' + action + '" class="' + cls + '" title="' + title + '" aria-label="' + (title || label.replace(/<[^>]*>/g, "")) + '">' + label + "</button>";
      var html = (id, v) => $(id).innerHTML = v;
      var paths = {
        p: "M13 36Q13 31 19 28L20 23H16L19 19A7 7 0 1 1 29 19L32 23H28L29 28Q35 31 35 36Z",
        r: "M14 36L16 19 12 15V7H18V12H21V7H27V12H30V7H36V15L32 19 34 36Z M16 19H32",
        n: "M10 36Q11 29 21 24L24 18 15 24 8 21 10 16 18 8 19 3 24 7Q39 8 37 36Z M30 14Q34 20 32 28 M17 14L19 13",
        b: "M12 36L19 28Q8 21 21 10A4 4 0 1 1 27 10Q40 21 29 28L36 36Z M19 28H29 M29 13L23 21",
        q: "M13 36L7 13 17 23 16 9 24 21 32 9 31 23 41 13 35 36Z M13 31H35",
        k: "M24 3V15M19 7H29M14 36C14 28 3 20 10 14Q15 9 24 16Q33 9 38 14C45 20 34 28 34 36Z M14 31Q24 28 34 31"
      };
      function piece(t, c) {
        return '<svg viewBox="0 0 48 48" fill="' + (c === "w" ? "#fffcf5" : "#53504e") + '" stroke="' + (c === "w" ? "#494644" : "#292725") + '" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="' + paths[t] + '"/>' + (t === "q" ? [[7, 12], [16, 8], [32, 8], [41, 12]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="2.6"/>').join("") : "") + '<path d="M9 42Q9 35 15 35H33Q39 35 39 42Z"/></svg>';
      }
      var colors = { Best: "#a8d46f", Excellent: "#c8df9f", Good: "#9fbfca", Forced: "#bab9b4", Inaccuracy: "#ffda67", Mistake: "#ff9e52", Blunder: "#ff7469", "Missed win": "#d09aff" };
      var types = Object.keys(colors);
      var flag = (g2) => types.indexOf(g2) >= 4;
      function badge(g2) {
        return g2 ? '<svg class="badge" viewBox="0 0 24 24"><title>' + g2 + '</title><circle cx="12" cy="12" r="11" fill="' + colors[g2] + '"/><path fill="none" stroke="#252421" stroke-width="2.4" d="' + ["M6 15L6 9 10 12 12 7 14 12 18 9 18 16H6", "M6 14L12 8 18 14M7 18L12 13 17 18", "M6 14L12 8 18 14", "M6 10H18M6 14H18", "M5 13Q8 7 12 12T19 11", "M12 5V14M12 16V19", "M8 6V14M16 6V14M8 16V19M16 16V19", "M6 6L18 18M18 6L6 18"][types.indexOf(g2)] + '"/></svg>' : "";
      }
      var pendingResume = 0;
      var solved = "";
      var variation = null;
      var step = 0;
      var clocks = {};
      var m;
      var pos;
      var h;
      var pgn2;
      var s = [];
      var g = [];
      var n = 0;
      var flip = false;
      var tab = "Report";
      var work;
      var trial;
      var selected;
      var filter = "";
      var branch;
      var raw;
      var historyList = JSON.parse(localStorage.kr || "[]");
      var results = [];
      var token = 0;
      var arrows = [];
      var hint = 0;
      var info = "";
      var user = "";
      var saved = localStorage.save !== "no";
      var side = (c) => c === "w" ? "White" : "Black";
      var name = (c) => h[side(c)] && h[side(c)] !== "?" ? h[side(c)] : side(c);
      var num = (i) => m[i - 1].before.split(" ").pop() + (m[i - 1].color === "w" ? ". " : "... ") + m[i - 1].san;
      function load(p, u = "") {
        if (!p.trim()) throw Error("Paste a game or choose a PGN file.");
        let c = new Chess();
        try {
          c.loadPgn(p.trim());
        } catch {
          throw Error("Check the notation. Only standard chess PGNs are supported.");
        }
        let a = c.history({ verbose: true }), mdata = c.getHeaders();
        if (!a.length) throw Error("No moves found.");
        if (!["1-0", "0-1", "1/2-1/2"].includes(mdata.Result) && !c.isGameOver()) throw Error("Import a finished game with its result.");
        if (mdata.Variant && !/standard|normal/i.test(mdata.Variant)) throw Error("Only standard chess is supported.");
        clocks = Object.fromEntries(c.getComments().map((o) => [o.fen, o.comment.match(/\[%clk ([0-9:.]+)\]/)?.[1]]));
        pendingResume = 0;
        h = mdata;
        m = a;
        pgn2 = p;
        user = u;
        pos = [m[0].before, ...m.map((x) => x.after)];
        flip = !!u && name("b").toLowerCase() === u.toLowerCase();
        s = [];
        g = [];
        filter = "";
        modal.close();
        go(0, "Report");
        scan(6e3);
        if (saved && p !== demo) try {
          historyList = [{ p, u, title: lesson(), result: h.Result, count: m.at(-1).before.split(" ").pop() }, ...historyList.filter((x) => x.p !== p)].slice(0, 25);
          localStorage.kr = JSON.stringify(historyList);
        } catch {
        }
      }
      function engine(fen, nodes, done, fail) {
        let w = new Worker("stockfish-19-lite-single.js"), data = {}, i = 0;
        w.onerror = fail;
        function next() {
          let c = new Chess(fen[i]);
          data = { v: 0, line: [], depth: 0 };
          if (c.isCheckmate() || c.isDraw()) {
            data.end = c.isCheckmate() ? "Checkmate \xB7 " + side(c.turn() === "w" ? "b" : "w") + " wins" : c.isStalemate() ? "Stalemate" : "Draw";
            data.v = c.isCheckmate() ? c.turn() === "w" ? -1e4 : 1e4 : 0;
            finish();
            return;
          }
          w.postMessage("position fen " + fen[i]);
          w.postMessage("go nodes " + nodes);
        }
        function finish() {
          done(data, i);
          if (++i < fen.length) next();
          else w.terminate();
        }
        w.onmessage = ({ data: t }) => {
          if (t === "uciok") next();
          let a = t.match(/depth (\d+).*score (cp|mate) (-?\d+).* pv (.*)/);
          if (a) {
            let c = new Chess(fen[i]), v = +a[3] * (c.turn() === "w" ? 1 : -1), line2 = [];
            for (let move of a[4].trim().split(" ").slice(0, 8)) try {
              line2.push(c.move(move));
            } catch {
              break;
            }
            data = { depth: +a[1], v: a[2] === "mate" ? Math.sign(v) * 1e4 : v, mate: a[2] === "mate" ? Math.abs(v) : 0, line: line2 };
          }
          if (t.startsWith("bestmove")) finish();
        };
        w.postMessage("uci");
        return w;
      }
      var chance = (v) => 100 / (1 + Math.exp(-v / 280));
      var loss = (i) => Math.max(0, (chance(s[i - 1].v) - chance(s[i].v)) * (m[i - 1].color === "w" ? 1 : -1));
      function grade(i) {
        let x = m[i - 1], a = s[i - 1], b = s[i], d = loss(i), sign = x.color === "w" ? 1 : -1;
        if (new Chess(pos[i - 1]).moves().length === 1) return "Forced";
        if (a.line[0]?.san === x.san) return "Best";
        if (a.mate && a.v * sign > 0 && b.v * sign < 150) return "Missed win";
        return d >= 20 || b.mate === 1 && b.v * sign < 0 && !a.mate ? "Blunder" : d >= 10 ? "Mistake" : d >= 5 ? "Inaccuracy" : d >= 2 ? "Good" : "Excellent";
      }
      function scan(nodes) {
        work?.terminate();
        let tmp = [], start = Date.now(), mode = nodes === 6e3 ? "Quick" : "Deep";
        $("status").textContent = "Starting local Stockfish 19\u2026";
        work = engine(pos, nodes, (a, i) => {
          tmp.push(a);
          let end = i === m.length;
          $("status").textContent = mode + " \xB7 " + (end ? "Analysis complete \xB7 " + (mode === "Quick" ? "approximate" : "60k nodes per search") : Math.round(i / m.length * 100) + "% \xB7 " + (m.length - i) + " positions left" + (i > 3 ? " \xB7 ~" + Math.ceil((Date.now() - start) * (m.length - i) / i / 1e3) + "s" : ""));
          if (end) {
            $("status").textContent = "";
            s = tmp;
            g = m.map((_, j) => grade(j + 1));
            g.unshift("");
            if (pendingResume) {
              go(pendingResume);
              pendingResume = 0;
            } else render();
            remember();
          }
        }, () => $("status").textContent = "Engine failed. Reload to retry.");
      }
      function verdict(a) {
        if (!a) return "Analyzing position\u2026";
        return a.end || (a.mate ? side(a.v > 0 ? "w" : "b") + " has mate in " + a.mate : (Math.abs(a.v) < 25 ? "Roughly equal" : side(a.v > 0 ? "w" : "b") + (Math.abs(a.v) > 250 ? " is winning" : " is better")) + " \xB7 " + score(a));
      }
      var score = (a) => a.mate ? "M" + a.mate : a.end && a.v ? "Mate" : (a.v > 0 ? "+" : "") + (a.v / 100).toFixed(2);
      function remember() {
        if (!saved || pgn2 === demo || !s.length) return;
        let entry = historyList.find((x) => x.p === pgn2);
        if (entry) try {
          entry.n = n;
          entry.stats = ["w", "b"].map((c) => accuracy(bySide(c))).join(" / ");
          localStorage.kr = JSON.stringify(historyList);
        } catch {
        }
      }
      function go(i, t = "Coach") {
        solved = "";
        variation = null;
        n = Math.min(m.length, Math.max(0, i));
        tab = t;
        selected = trial = branch = null;
        info = "";
        hint = 0;
        arrows = [];
        token++;
        render();
        remember();
      }
      var square = (j) => "abcdefgh"[j % 8] + (8 - (j >> 3));
      var current = () => branch || new Chess(pos[trial ? n - 1 : n]);
      function board() {
        let c = current(), a = trial ? null : branch ? raw : s[n], x = branch ? branch.history({ verbose: true }).at(-1) : trial ? null : m[n - 1], out = "", legal = selected ? c.moves({ square: selected, verbose: true }).map((z) => z.to) : [];
        for (let i = 0; i < 64; i++) {
          let j = flip ? 63 - i : i, q = square(j), p = c.get(q);
          out += '<button data-q="' + q + '" aria-label="' + q + (p ? " " + side(p.color) + " " + pieceName[p.type] : "") + '" class="' + ((j % 8 + (j >> 3)) % 2 ? "dark " : "") + ([x?.from, x?.to, selected].includes(q) ? "lit " : "") + (legal.includes(q) ? "legal " : "") + (p?.type === "k" && p.color === c.turn() && c.inCheck() ? "check" : "") + '">' + (p ? piece(p.type, p.color) : "") + (i % 8 ? "" : "<i>" + q[1] + "</i>") + (i >= 56 ? '<i class="filemark">' + q[0] + "</i>" : "") + (q === x?.to && !branch ? badge(g[n]) : "") + "</button>";
        }
        let coord = (q) => {
          let j = "abcdefgh".indexOf(q[0]) + 8 * (8 - q[1]);
          if (flip) j = 63 - j;
          return [j % 8 * 100 + 50, Math.floor(j / 8) * 100 + 50];
        };
        let lines = [...arrows];
        if (!trial && !branch && tab === "Coach" && a?.line[0]) lines.push([a.line[0].from, a.line[0].to, "#3187bf"]);
        out += '<svg viewBox="0 0 800 800">' + lines.map(([f, t, color]) => {
          let [x2, y] = coord(f), [u, v] = coord(t), d = Math.hypot(u - x2, v - y);
          return '<g opacity=".84" fill="' + color + '" transform="translate(' + x2 + " " + y + ") rotate(" + Math.atan2(v - y, u - x2) * 180 / Math.PI + ')">' + (d ? '<path d="M0 -9H' + (d - 39) + "V-25L" + d + " 0 " + (d - 39) + ' 25V9H0Z"/>' : '<circle r="46"/>') + "</g>";
        }).join("") + "</svg>";
        html("board", out);
        $("fill").style.height = (a ? chance(a.v) : 50) + "%";
        $("fill").style[flip ? "top" : "bottom"] = "0";
        $("fill").style[flip ? "bottom" : "top"] = "auto";
        $("val").textContent = a ? score(a) : "";
        $("val").style.color = flip ? "white" : "#252421";
        $("bar").title = verdict(a) + " \xB7 depth " + (a?.depth || 0);
        let material = c.board().flat().reduce((v, p) => v + (p ? (p.color === "w" ? 1 : -1) * points[p.type] : 0), 0);
        ["bottom", "top"].forEach((id, i) => {
          let col = i ^ flip ? "b" : "w", adv = material * (col === "w" ? 1 : -1);
          html(id, '<span class="avatar">' + piece("p", col) + "</span><strong>" + esc(name(col)) + "</strong><small>" + esc(h[side(col) + "Elo"] || "") + "</small><span>" + m.slice(0, trial ? n - 1 : n).filter((z) => z.color === col && z.captured).map((z) => piece(z.captured, z.color === "w" ? "b" : "w")).join("") + (adv > 0 ? " +" + adv : "") + "</span>" + (branch ? "" : clocks[m.slice(0, trial ? n - 1 : n).findLast((z) => z.color === col)?.after] || "") + (c.turn() === col && !c.isGameOver() ? "<em>" + side(col) + " to move</em>" : ""));
        });
      }
      var points = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
      var pieceName = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
      var indices = () => m.map((_, i) => i + 1);
      var flags = () => indices().filter((i) => flag(g[i]));
      var phase = (i) => new Chess(pos[i - 1]).board().flat().reduce((v, p) => v + (p && p.type !== "p" ? points[p.type] : 0), 0) <= 24 ? "Endgame" : i <= 16 ? "Opening" : "Middlegame";
      function graph() {
        if (!s.length) return "";
        let x = (i) => 34 + 329 * i / m.length, y = (a) => 70 - Math.min(5, Math.max(-5, a.v / 100)) * 11;
        return '<svg class="graph" viewBox="0 0 375 154"><path fill="#201f1d" d="M34 15H363V125H34Z"/><path fill="#ecead7" d="M34 125L' + s.map((a, i) => x(i) + " " + y(a)).join(" L") + ' V125Z"/><path stroke="#918d80" stroke-dasharray="4 3" d="M34 70H363"/><g fill="#ccc" font-size="13"><text y="19">+5</text><text y="74">0</text><text y="125">\u22125</text>' + indices().filter((i) => m[i - 1].color === "w" && Math.floor(i / 2) % Math.ceil(m.length / 12) === 0).map((i) => '<text x="' + (x(i) - 6) + '" y="144">' + m[i - 1].before.split(" ").pop() + "</text>").join("") + '</g><path stroke="#91be57" stroke-width="3" d="M' + x(n) + ' 7V129"/>' + s.map((a, i) => '<circle cx="' + x(i) + '" cy="' + y(a) + '" r="' + (i === n ? 6 : flag(g[i]) ? 5 : 2) + '" fill="' + (flag(g[i]) ? colors[g[i]] : "#769656") + '"/><rect fill="transparent" x="' + (x(i) - 165 / m.length) + '" width="' + 330 / m.length + '" height="130"><title>' + (i ? num(i) + " \xB7 " + g[i] + " \xB7 " + score(s[i - 1]) + " to " : "") + verdict(a) + "</title></rect>").join("") + "</svg>";
      }
      var bySide = (c) => indices().filter((i) => m[i - 1].color === c);
      var avg = (a) => a.reduce((x, y) => x + y, 0) / a.length;
      var accuracy = (a) => a.length ? Math.round(avg(a.map((i) => 100 * Math.exp(-loss(i) / 25)))) + "%" : "\u2014";
      var rating = (c) => {
        let r = Number(h[side(c) + "Elo"]);
        return Number.isInteger(r) && r > 0 && r < 5e3 ? r : 0;
      };
      function estimate(c) {
        const opp = c === "w" ? "b" : "w", base = rating(opp), a = bySide(c).filter((i) => g[i] !== "Forced"), b = bySide(opp).filter((i) => g[i] !== "Forced");
        if (!base || Math.min(a.length, b.length) < 10) return "\u2014";
        const quality = (arr) => avg(arr.map((i) => Math.exp(-loss(i) / 25)));
        const expected = 0.5 + (quality(a) - quality(b)) * 0.45;
        return "\u2248 " + Math.max(100, 50 * Math.round((base + 400 * Math.log10(expected / (1 - expected))) / 50));
      }
      function titleFor(p) {
        let get = (k) => p.split("[" + k + ' "')[1]?.split('"')[0];
        return (get("White") || "White") + " vs " + (get("Black") || "Black");
      }
      var lesson = () => pgn2 === demo ? "The Opera Game" : m.map((x) => x.san).join(" ") === "f3 e5 g4 Qh4#" ? "Fool\u2019s Mate" : h.Opening || titleFor(pgn2);
      function report() {
        let sides = ["w", "b"], worst = s.length ? flags().sort((a, b) => loss(b) - loss(a))[0] : 0;
        let out = '<div class="heading"><h2>' + esc(lesson()) + "</h2><small>" + esc(h.Result) + "</small></div>";
        if (!s.length) return out + "<p>Reviewing moves on your device\u2026</p>";
        out += btn("start", "Start review", "primary wide") + '<div class="cols">' + sides.map((c) => "<div><small>" + side(c) + (rating(c) ? " " + rating(c) : "") + "</small><strong>" + esc(name(c)) + '</strong><div class="score">' + accuracy(bySide(c)) + '</div><meter min="0" max="100" value="' + parseInt(accuracy(bySide(c))) + '"></meter></div>').join("") + "</div><small>Estimated accuracy</small>";
        out += (sides.every((c) => estimate(c) === "\u2014") ? "<small>Game rating needs rated PGN data and 10 non-forced moves per side.</small>" : '<div class="cols">' + sides.map((c) => "<strong>" + estimate(c) + "</strong>").join("") + "</div>") + "<details><summary>Game rating \u2022 experimental estimate</summary><p>Unofficial Knight Review estimate on the opponent\u2019s rating scale. Requires an opponent rating and 10 non-forced moves each. Q is unrounded accuracy as a fraction, excluding forced moves. We use P = 0.5 + 0.45 \xD7 (your Q \u2212 opponent Q), then add 400 log\u2081\u2080(P / (1 \u2212 P)) to the opponent rating, rounded to 50 with a floor of 100. This experimental comparison is uncalibrated and cannot predict your account rating. Ratings beside player colors come from the PGN.</p></details>";
        if (worst) out += btn("move:" + worst, "Turning point   " + num(worst) + "   " + g[worst], "wide");
        out += graph() + "<p>" + esc([h.Date?.includes("?") ? "" : h.Date, h.TimeControl && h.TimeControl !== "?" ? "Time control " + h.TimeControl : "", s.at(-1).end || h.Termination].filter(Boolean).join(" \u2022 ")) + "</p>";
        if (pgn2 === demo) out += "<p>Morphy developed quickly, castled queenside and brought a rook to the open d-file. Watch how the pin on d7 sets up the final attack.</p>";
        else if (worst) out += "<p>" + explain(worst) + "</p>";
        out += '<h3>Move quality</h3><div class="stats"><small>White</small><small>Filter moves</small><small>Black</small>' + types.filter((t) => g.includes(t)).map((t) => bySide("w").filter((i) => g[i] === t).length + btn("filter:" + t, badge(t) + t) + bySide("b").filter((i) => g[i] === t).length).join("") + "</div>";
        const cp = (c) => {
          let a = bySide(c).filter((i) => Math.max(Math.abs(s[i].v), Math.abs(s[i - 1].v)) < 1e4);
          return a.length ? Math.round(avg(a.map((i) => Math.max(0, (s[i - 1].v - s[i].v) * (c === "w" ? 1 : -1))))) : "\u2014";
        };
        out += '<small>Mean centipawn loss excluding mates</small><div class="stats">' + cp("w") + "<p>ACPL</p>" + cp("b") + ["Opening", "Middlegame", "Endgame"].filter((t) => indices().some((i) => phase(i) === t)).map((t) => accuracy(bySide("w").filter((i) => phase(i) === t)) + "<p>" + t + "</p>" + accuracy(bySide("b").filter((i) => phase(i) === t))).join("") + "</div>";
        return out + deep();
      }
      var deep = () => "<p>Stockfish 19 runs locally. Quick searches can miss tactics. Deep uses 60,000 nodes instead of 6,000 per position.</p>" + btn("deep", "Run deep analysis", "wide");
      function moves() {
        let out = '<select id="filter" aria-label="Move quality"><option value="">All moves</option>' + types.filter((t) => g.includes(t)).map((t) => "<option " + (t === filter ? "selected" : "") + ">" + t + "</option>").join("") + '</select><div class="moves"><small></small><small>White</small><small>Black</small>', last = "";
        for (let i = 1; i <= m.length; ) {
          let a = m[i - 1].color === "w" ? i++ : 0, b = m[i - 1]?.color === "b" ? i++ : 0;
          if (filter && ![g[a], g[b]].includes(filter)) continue;
          let t = phase(a || b);
          if (last !== t) out += '<div class="phase">' + (last = t) + "</div>";
          out += "<span>" + m[(a || b) - 1].before.split(" ").pop() + "</span>" + [a, b].map((j) => j && (!filter || g[j] === filter) ? btn("move:" + j, m[j - 1].san + badge(g[j]), j === n ? "active" : "", num(j) + " " + (g[j] || "")) : "<span></span>").join("");
        }
        return out + "</div>";
      }
      function explain(i) {
        let x = m[i - 1], a = s[i - 1], b = s[i], z = b.line[0], best = a.line[0], who = side(x.color), opp = side(x.color === "w" ? "b" : "w");
        if (pgn2 === demo && i === 22 && best?.san === "Kd8") return "The knight on d7 is pinned to the king by the bishop on b5. Castling queenside brings the white rook to d1, adding pressure on d7. Moving the king to d8 instead sidesteps that pin.";
        if (x.san.endsWith("#")) return who + " delivers checkmate. The king has no legal escape and the check cannot be blocked or captured.";
        if (b.end) return b.end;
        if (z?.san.endsWith("#")) {
          let c = new Chess(pos[i]), k = c.board().flat().find((p) => p?.type === "k" && p.color === x.color).square;
          return "After " + x.san + ", " + opp + " can play " + z.san + ". The " + pieceName[z.piece] + " on " + z.to + " gives mate" + (z.to === "h4" && k === "e1" && z.piece === "q" ? " along the open h4\u2013g3\u2013f2\u2013e1 diagonal" : "") + "." + (best && best.san !== x.san && !new Chess(best.after).moves().some((q) => q.endsWith("#")) ? " " + best.san + " avoids immediate mate." : "");
        }
        if (a.mate === 1 && best?.san.endsWith("#")) return "There was an immediate checkmate with " + best.san + ".";
        if (i === 1 && x.san === "f3" && pos[0] === new Chess().fen()) return "The f-pawn leaves the e1\u2013h4 diagonal open and takes f3 away from the knight on g1. With 1. e4 you control d5 and f5 and open paths for your bishop and queen. Before moving a pawn near your king, check which squares it stops protecting.";
        let text = x.captured ? who + " takes the " + pieceName[x.captured] + " on " + x.to + ". " : x.san.includes("+") ? "This check forces a response. " : x.san.startsWith("O") ? "Castling brings the rook into play. " : "";
        let after = new Chess(pos[i]);
        if (z?.captured && !after.isAttacked(z.to, x.color)) text += "The " + pieceName[z.captured] + " on " + z.to + " is undefended. ";
        if (!text && "nb".includes(x.piece) && x.from[1] === (x.color === "w" ? "1" : "8") && phase(i) === "Opening") text += "This brings a " + pieceName[x.piece] + " off the back rank and into play. ";
        if (x.piece === "p") {
          let targets = ["e4", "e5", "d4", "d5"].filter((q) => Math.abs(q.charCodeAt(0) - x.to.charCodeAt(0)) === 1 && +q[1] === +x.to[1] + (x.color === "w" ? 1 : -1));
          if (targets.length) text += "The pawn now controls " + targets.join(" and ") + ", fighting for the center. ";
        }
        if (z) {
          let next = new Chess(z.after), targets = next.board().flat().filter((p) => p && p.color === x.color && "krq".includes(p.type) && next.attackers(p.square, z.color).includes(z.to));
          if (targets.length >= 2) text += "Watch for a fork. " + z.san + " attacks " + targets.map((p) => p.square).join(" and ") + ". ";
        }
        if (z) text += opp + " can " + (z.captured ? "take the " + pieceName[z.captured] + " on " + z.to + " with " + z.san : z.san.includes("+") ? "give check with " + z.san : "reply with " + z.san) + ". ";
        if (best && best.san !== x.san) text += "Stockfish prefers " + best.san + (best.captured ? " to capture the " + pieceName[best.captured] + " on " + best.to : best.san.includes("+") ? " to give check" : "") + ".";
        return text || verdict(b);
      }
      function coach() {
        if (solved) return "<h2>Correct</h2><p>" + solved + '</p><div class="row">' + (flags().some((i) => i > n) ? btn("puzzle", "Next puzzle", "primary") : btn("report", "Finish practice", "primary")) + btn("answer", "Compare best line") + btn("exit", "Original mistake") + btn("next", "Continue review") + "</div>";
        if (variation) return "<h2>" + variation.title + "</h2>" + line(variation) + "<p>Step " + step + " of " + variation.line.length + '</p><div class="row">' + (step ? btn("backline", "Previous") : "") + (step < variation.line.length ? btn("forwardline", "Next move", "primary") : "") + btn("exit", "Return to game") + "</div>";
        if (trial) return "<h2>Find a stronger move</h2><p>" + side(current().turn()) + ' to play. Select a piece and its destination.</p><div role="status">' + info + '</div><div class="row">' + btn("hint", "Hint") + btn("answer", "Show answer") + btn("exit", "Exit practice") + "</div>";
        if (branch) return "<h2>Explore position</h2>" + verdict(raw) + "<p>" + branch.history().join(" ") + "</p>" + line(raw) + '<div class="row">' + btn("undo", "Undo") + btn("exit", "Return to game") + "</div>";
        if (!n) return "<h2>Starting position</h2><p>Play a move to explore, or step through the game.</p>" + btn("start", "First move", "primary");
        let a = s[n - 1], b = s[n];
        if (!b) return "Analyzing position\u2026";
        return '<img class="coach" src="mark.svg" alt=""><h2>' + num(n) + ' <em style="color:' + colors[g[n]] + '">' + g[n] + "</em></h2><small>" + verdict(b) + "</small><p>" + explain(n) + '</p><div class="row">' + (flag(g[n]) ? btn("retry", "Retry", "primary") : "") + (a.line[0]?.san !== m[n - 1].san ? btn("answer", "Best move") : "") + (b.line.length ? btn("reply", "Show reply") : "") + "</div>" + (b.line.length ? "<small>Blue arrow \xB7 predicted reply</small>" + line(b) : "") + (a.line[0]?.san !== m[n - 1].san ? "<small>Instead of " + m[n - 1].san + "</small>" + line(a) : "") + btn("flag", flags().some((i) => i > n) ? "Next flagged move" : "End of flagged moves", "wide") + "<p>" + info + "</p>";
      }
      var line = (a) => a?.line.length ? '<div class="line">' + a.line.map((x, i) => (x.color === "w" || !i ? x.before.split(" ").pop() + (x.color === "w" ? ". " : "... ") : "") + x.san).join(" ") + "</div>" : "";
      function render() {
        board();
        document.querySelector("header").innerHTML = ["Report", "Coach", "Moves", "Graph"].map((t) => btn("tab:" + t, t, t === tab ? "active" : "")).join("") + btn("size", icon(Maximize), "resize", "Resize review");
        html("body", tab === "Report" ? report() : tab === "Moves" ? moves() : tab === "Graph" ? "<h2>Advantage</h2>" + verdict(s[n]) + graph() + (n && s[n] ? "<h3>" + num(n) + " \u2022 " + g[n] + "</h3><p>Before " + score(s[n - 1]) + " &nbsp; After " + score(s[n]) + "</p>" + btn("move:" + n, "Review position", "wide") : "") + "<p>White above zero, Black below. Scale clipped at five pawns. Drag to inspect, or select a point for coaching.</p>" + deep() : coach());
        $("body").scrollTop = 0;
        if (tab === "Moves") document.querySelector(".moves .active")?.scrollIntoView({ block: "center" });
      }
      function dialog(title, content) {
        html("inside", "<h2>" + title + "</h2>" + content);
        $("error").textContent = "";
        modal.showModal();
      }
      function imports() {
        dialog("Review a game", '<p>Free, unlimited analysis on this device.</p><label>Public game archive<select id="platform"><option>Chess.com</option><option>Lichess</option></select></label><label><span id="which">Chess.com username</span><input id="username"></label>' + btn("find", "Find games", "primary wide") + '<small>Lookup sends your query to the selected platform.</small><div id="recent"></div><h3>Import notation</h3><label>PGN is the move record from Share or Export.<textarea rows="4" id="pgn" placeholder="Paste a completed game here"></textarea></label><label class="file">' + icon(Upload) + ' Choose or drop a PGN file<input type="file" hidden id="file" accept=".txt,.pgn"></label>' + btn("analyze", "Analyze game", "primary wide"));
        $("platform").onchange = () => $("which").textContent = $("platform").value === "Lichess" ? "Lichess username or game URL" : "Chess.com username";
        modal.ondragover = (e) => e.preventDefault();
        modal.ondrop = async (e) => {
          e.preventDefault();
          if ($("pgn") && e.dataTransfer.files.length) $("pgn").value = await e.dataTransfer.files[0].text();
        };
        $("file").onchange = async (e) => $("pgn").value = await e.target.files[0].text();
      }
      async function find() {
        let u = $("username").value.trim(), lich = $("platform").value === "Lichess", link = u.match(/^https:\/\/lichess.org\/(\w{8})/), el = $("recent");
        if (!/^[\w-]{2,40}$/.test(u) && !(lich && link)) throw Error("Enter a valid username or select Lichess for a game link.");
        el.textContent = "Searching\u2026";
        try {
          if (lich) {
            let r = await fetch("https://lichess.org/" + (link ? "game/export/" + link[1] : "api/games/user/" + u + "?max=12&finished=true"), { headers: { Accept: "application/x-chess-pgn" } });
            results = (await r.text()).trim().split(/\n\s*(?=\[Event )/).filter((p) => p.includes('[Result "') && !p.includes('[Result "*"]'));
          } else {
            let url = "https://api.chess.com/pub/player/" + u.toLowerCase() + "/games/", d = await (await fetch(url + "archives")).json(), month = d.archives.at(-1);
            if (!month?.startsWith(url)) throw Error();
            results = (await (await fetch(month)).json()).games.reverse().filter((x) => x.rules === "chess").slice(0, 15).map((x) => x.pgn);
          }
          el.dataset.user = link ? "" : u;
          el.innerHTML = results.map((p, i) => btn("recent:" + i, esc(["White", "Black", "Result"].map((k) => p.split("[" + k + ' "')[1]?.split('"')[0]).join(" \xB7 ")), "wide")).join("") || "No completed games found.";
        } catch {
          el.textContent = "Could not reach this archive. Check the username or paste a PGN.";
        }
      }
      function settings() {
        dialog("Settings & privacy", '<label>Board theme<select id="theme">' + Object.keys(themes).map((t) => "<option " + (localStorage.theme === t ? "selected" : "") + ">" + t + "</option>").join("") + '</select></label><label><input style="width:auto" id="save" type="checkbox" ' + (saved ? "checked" : "") + "> Remember up to 25 games on this device</label>" + btn("clear", "Clear history", "wide") + btn("deep", "Deep scan \xB7 60,000 nodes", "wide") + btn("export", "Download original PGN", "wide") + btn("fen", "Copy position as FEN", "wide") + btn("help", "Method, privacy & extension", "wide"));
        $("theme").onchange = (e) => theme(e.target.value);
        $("save").onchange = (e) => localStorage.save = (saved = e.target.checked) ? "yes" : "no";
      }
      var themes = { Classic: ["#eeeed2", "#769656"], Walnut: ["#f4ddba", "#a27652"], Blue: ["#e3ecf3", "#698ba6"], Slate: ["#ddd", "#777"] };
      function theme(t) {
        localStorage.theme = t;
        ["--light", "--dark"].forEach((k, i) => document.documentElement.style.setProperty(k, themes[t][i]));
      }
      function help() {
        dialog("About Knight Review", '<p>Independent free review for finished games. No affiliation with Chess.com. Use the arrow keys to step, F to flip, M for flagged moves and R to retry. Right-drag draws arrows. Moving pieces explores an alternative.</p><h3>Scoring</h3><p>Stockfish 19 lite runs locally. Positive values favor White. Each side\u2019s estimated score uses 100 / (1 + exp(\u2212centipawns / 280)) from its perspective. Accuracy averages 100 \xD7 exp(\u2212loss / 25) for nonnegative score drops. This is a heuristic, not a calibrated probability. At 2, 5, 10 and 20 points lost, Excellent becomes Good, Inaccuracy, Mistake and Blunder. Best and forced moves, lost mating lines and immediate mate threats have special labels. Opening covers the first eight moves. Endgame starts at 24 or fewer non-pawn material points.</p><h3>Privacy & optional extension</h3><p>PGNs stay in the browser. Public lookups contact the chosen service. History saves PGNs and lookup names locally unless disabled. No account needed.</p><p>The optional <a href="extension.zip">extension source ZIP</a> is unpacked and has no store review. Its content script runs on www.chess.com, checks for a game result and reads visible moves to open this site with notation in the URL fragment. Detection can fail. Browser history may retain this data. Inspect the files before using Chrome\u2019s Load unpacked option in developer mode. Remove via chrome://extensions.</p><a href="https://github.com/nmrugg/stockfish.js">Stockfish source</a> \xB7 <a href="Copying.txt">GPL</a> \xB7 <a href="chess-license.txt">chess.js</a> \xB7 <a href="icons.txt">Lucide</a> \xB7 <a href="inter.txt">Inter</a> \xB7 <a href="manrope.txt">Manrope</a>');
      }
      function explore(c) {
        branch = c;
        raw = null;
        trial = null;
        tab = "Coach";
        selected = null;
        render();
        let id = ++token;
        engine([c.fen()], 2e4, (a) => {
          if (id === token) {
            raw = a;
            render();
          }
        }, () => {
        });
      }
      function play(q) {
        if (variation || solved) return;
        let c = current();
        if (!selected || c.get(q)?.color === c.turn()) {
          selected = c.get(q)?.color === c.turn() ? q : null;
          board();
          return;
        }
        let move;
        try {
          move = c.move({ from: selected, to: q, promotion: c.get(selected)?.type === "p" && /[18]/.test(q) ? prompt("Promote to q, r, b or n", "q") : "q" });
        } catch {
          selected = null;
          board();
          return;
        }
        selected = null;
        if (!trial) return explore(c);
        let id = ++token, idx = n;
        info = "Checking " + move.san + "\u2026";
        render();
        engine([c.fen()], 16e3, (a) => {
          if (id !== token) return;
          let sign = move.color === "w" ? 1 : -1, ok = move.san === s[idx - 1].line[0]?.san || move.san !== m[idx - 1].san && (chance(s[idx - 1].v) - chance(a.v)) * sign < 4;
          info = ok ? "Solved with " + move.san + ". " + verdict(a) : "Try again. " + move.san + " leads to " + verdict(a) + line(a);
          if (ok) {
            trial = null;
            branch = c;
            raw = a;
            solved = move.san + " works. " + (s[idx].mate === 1 && !c.moves().some((z) => z.endsWith("#")) ? "You avoided immediate checkmate. " : "") + (move.san === "e4" && move.color === "w" ? "Your pawn challenges the center by controlling d5 and f5. " : "") + (move.san === s[idx - 1].line[0].san ? "You found the engine\u2019s first choice." : "This is a close alternative to " + s[idx - 1].line[0].san + ".");
          }
          render();
        }, () => {
        });
      }
      function exportPosition() {
        navigator.clipboard.writeText(current().fen()).then(() => dialog("Position copied", "FEN copied to clipboard.")).catch(() => dialog("Position", esc(current().fen())));
      }
      function variationAt(j, title) {
        if (!s[j]?.line.length) return;
        go(n);
        variation = { ...s[j], title, j };
        setStep(1);
      }
      function setStep(k) {
        step = k;
        branch = new Chess(pos[variation.j]);
        for (let x of variation.line.slice(0, k)) branch.move(x.san);
        raw = null;
        render();
      }
      var actions = {
        analysis: () => explore(new Chess(pos[n])),
        size: () => document.body.dataset.size = { small: "large", large: "normal", normal: "small" }[document.body.dataset.size || "normal"],
        fen: exportPosition,
        import: imports,
        find,
        settings,
        help,
        clear: () => {
          historyList = [];
          localStorage.removeItem("kr");
          modal.close();
        },
        history: () => dialog("Recent reviews", historyList.map(({ p, title, result, count, stats, n: n2 }, i) => '<div class="row">' + btn("past:" + i, esc([title || titleFor(p), result, count ? count + " moves" : "", stats, n2 ? "Resume" : ""].filter(Boolean).join(" \u2022 "))) + btn("remove:" + i, icon(X), "", "Delete game") + "</div>").join("") || "<p>Your imported games will appear here.</p>"),
        remove: (i) => {
          historyList.splice(+i, 1);
          localStorage.kr = JSON.stringify(historyList);
          actions.history();
        },
        past: (i) => {
          let x = historyList[i];
          load(x.p, x.u);
          pendingResume = x.n || 0;
        },
        recent: (i) => load(results[i], $("recent").dataset.user),
        analyze: () => load($("pgn").value),
        deep: () => {
          modal.close();
          scan(6e4);
        },
        tab: (t) => go(n, t),
        start: () => go(1),
        move: (i) => go(+i),
        filter: (t) => {
          filter = t;
          go(n, "Moves");
        },
        first: () => go(0),
        last: () => go(m.length),
        prev: () => go(n - 1),
        next: () => go(n + 1),
        flip: () => {
          flip = !flip;
          board();
        },
        full: () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(),
        flag: () => {
          let i = flags().find((i2) => i2 > n);
          if (i) go(i);
          else dialog("Review complete", "No further flagged moves. " + btn("report", "Game report", "wide"));
        },
        report: () => {
          modal.close();
          go(0, "Report");
        },
        practice: () => {
          let i = flags()[0];
          if (i) {
            go(i);
            actions.retry();
          } else dialog("Practice", "No flagged moves available yet.");
        },
        retry: () => {
          if (!flag(g[n]) || !s[n - 1]?.line.length) return;
          go(n);
          trial = true;
          render();
        },
        hint: () => {
          if (!trial) return;
          let z = s[n - 1].line[0];
          if (!z) return;
          info = ["Look for checks, captures and immediate threats.", "Consider the " + pieceName[z.piece] + ".", "Look at " + z.from + ".", "Aim for " + z.to + "."][Math.min(3, hint++)];
          if (hint >= 3) selected = z.from;
          render();
        },
        puzzle: () => {
          let i = flags().find((j) => j > n);
          if (i) {
            go(i);
            actions.retry();
          }
        },
        answer: () => variationAt(n - 1, "Best line"),
        reply: () => variationAt(n, "Predicted reply"),
        backline: () => setStep(step - 1),
        forwardline: () => setStep(step + 1),
        undo: () => {
          branch.undo();
          explore(branch);
        },
        exit: () => go(n),
        export: () => {
          let a = document.createElement("a");
          a.href = URL.createObjectURL(new Blob([pgn2]));
          a.download = "review.pgn";
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1e3);
        }
      };
      html("menu", [[Plus, "New review", "import"], [ChartNoAxesCombined, "Analysis", "analysis"], [Target, "Practice", "practice"], [RotateCcw, "Deep scan", "deep"], [RotateCcwClock, "History", "history"], [Settings, "Settings", "settings"], [BookOpen, "Guide", "help"]].map(([i, t, a]) => btn(a, icon(i) + t, "", t)).join(""));
      document.querySelector("nav").innerHTML = [[CaretsToAxisDashedVertical, "flip"], [ChevronsLeft, "first"], [ChevronLeft, "prev"], [ChevronRight, "next"], [ChevronsRight, "last"], [Maximize, "full"]].map(([i, a]) => btn(a, icon(i), "", a)).join("");
      html("close", icon(X));
      $("close").onclick = () => modal.close();
      document.onclick = async (e) => {
        let b = e.target.closest("[data-act]");
        if (!b) return;
        let [a, v] = b.dataset.act.split(":");
        try {
          await actions[a](v);
        } catch (err) {
          $("error").textContent = err.message;
        }
      };
      $("body").onchange = (e) => {
        if (e.target.id === "filter") {
          filter = e.target.value;
          render();
        }
      };
      var down;
      $("board").oncontextmenu = (e) => e.preventDefault();
      $("board").onpointerdown = (e) => {
        down = e.target.closest("[data-q]")?.dataset.q;
      };
      $("board").onpointerup = (e) => {
        let q = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-q]")?.dataset.q;
        if (!q || !down) return;
        if (e.button === 2) {
          arrows.push([down, q, e.shiftKey ? "#ed6748" : "#eb9d28"]);
          board();
          return;
        }
        arrows = [];
        if (q !== down) selected = down;
        play(q);
      };
      $("board").onclick = (e) => {
        if (!e.detail && e.target.dataset.q) play(e.target.dataset.q);
      };
      $("body").onpointerdown = (e) => {
        let el = e.target.closest(".graph");
        if (!el) return;
        let r = el.getBoundingClientRect(), at = (x) => Math.max(0, Math.min(m.length, Math.round(((x - r.left) / r.width * 375 - 34) * m.length / 329)));
        document.onpointermove = (e2) => {
          n = at(e2.clientX);
          board();
        };
        document.onpointerup = (e2) => {
          document.onpointermove = document.onpointerup = null;
          go(at(e2.clientX), tab === "Graph" ? "Graph" : "Coach");
        };
      };
      document.onkeydown = (e) => {
        if (modal.open || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
        let a = { ArrowLeft: "prev", ArrowRight: "next", Home: "first", End: "last", f: "flip", m: "flag", r: "retry", h: "hint", Escape: "exit" }[e.key];
        if (a) {
          e.preventDefault();
          actions[a]();
        }
      };
      $("bar").onclick = () => dialog("Position evaluation", trial ? "Hidden during practice" : esc($("bar").title) + "<p>White fills the light section. M indicates a forced mate in the indicated number of moves.</p>");
      theme(localStorage.theme || "Classic");
      var game = new URLSearchParams(location.hash.slice(1)).get("game");
      if (game) history.replaceState(null, "", location.pathname);
      try {
        load(game || demo);
      } catch (e) {
        load(demo);
        imports();
        $("error").textContent = e.message;
      }
    }
  });
  require_studio();
})();
/*! Bundled license information:

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)

lucide/dist/esm/defaultAttributes.mjs:
lucide/dist/esm/createElement.mjs:
lucide/dist/esm/icons/book-open.mjs:
lucide/dist/esm/icons/carets-to-axis-dashed-vertical.mjs:
lucide/dist/esm/icons/chart-no-axes-combined.mjs:
lucide/dist/esm/icons/chevron-left.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/chevrons-left.mjs:
lucide/dist/esm/icons/chevrons-right.mjs:
lucide/dist/esm/icons/maximize.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/rotate-ccw-clock.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
lucide/dist/esm/icons/settings.mjs:
lucide/dist/esm/icons/target.mjs:
lucide/dist/esm/icons/upload.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.94.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
