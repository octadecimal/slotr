// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
// Bypasses TS6133. Allow declared but unused functions.
// @ts-ignore
function id(d: any[]): any { return d[0]; }
declare var assign: any;
declare var word: any;
declare var number: any;
declare var ref: any;
declare var and: any;
declare var or: any;
declare var plus: any;
declare var minus: any;
declare var multiply: any;
declare var divide: any;
declare var space: any;
declare var newline: any;

const moo = require('moo');
const lexer = moo.compile({
 number: /(?:\-?)[0-9]+(?:\.[0-9]+)?/,
 string:  /"(?:\\["\\]|[^\n"\\])*"/,
 lp: '(',
 rp: ')',
 lte: '<=',
 lt: '<',
 gte: '>=',
 gt: '>',
 not: '!',
 eql: '=',
 and: '&&',
 or: '||',
 plus: '+',
 minus: '-',
 multiply: '*',
 divide: '/',
 comma: ',',
 assign: ":",
 ref: /\$\w+/,
 word: /\w+/,
 space: / +/,
 newline: { match: /\s+/, lineBreaks: true },
 tab: /[ \t]/,
 comment: /\/\/.*/,
})

const node = (kind, type) => ({ kind: kind, type: type  })
const expr = (left, right) => ({ kind: "EXPR", left, right })


interface NearleyToken {
  value: any;
  [key: string]: any;
};

interface NearleyLexer {
  reset: (chunk: string, info: any) => void;
  next: () => NearleyToken | undefined;
  save: () => any;
  formatError: (token: never) => string;
  has: (tokenType: string) => boolean;
};

interface NearleyRule {
  name: string;
  symbols: NearleySymbol[];
  postprocess?: (d: any[], loc?: number, reject?: {}) => any;
};

type NearleySymbol = string | { literal: any } | { test: (token: any) => boolean };

interface Grammar {
  Lexer: NearleyLexer | undefined;
  ParserRules: NearleyRule[];
  ParserStart: string;
};

const grammar: Grammar = {
  Lexer: lexer,
  ParserRules: [
    {"name": "main$ebnf$1", "symbols": []},
    {"name": "main$ebnf$1", "symbols": ["main$ebnf$1", "NL"], "postprocess": (d) => d[0].concat([d[1]])},
    {"name": "main", "symbols": ["program", "_", "main$ebnf$1"], "postprocess": id},
    {"name": "main$ebnf$2", "symbols": []},
    {"name": "main$ebnf$2", "symbols": ["main$ebnf$2", "NL"], "postprocess": (d) => d[0].concat([d[1]])},
    {"name": "main", "symbols": ["test", "_", "main$ebnf$2"], "postprocess": id},
    {"name": "test$ebnf$1", "symbols": ["NL"], "postprocess": id},
    {"name": "test$ebnf$1", "symbols": [], "postprocess": () => null},
    {"name": "test", "symbols": [{"literal":"__TEST__"}, "_", {"literal":"EXPR"}, "_", "test$ebnf$1", "EXPR"], "postprocess": v => [v[5]]},
    {"name": "test$ebnf$2", "symbols": ["NL"], "postprocess": id},
    {"name": "test$ebnf$2", "symbols": [], "postprocess": () => null},
    {"name": "test", "symbols": [{"literal":"__TEST__"}, "_", {"literal":"ACTION"}, "_", "test$ebnf$2", "ACTION"], "postprocess": v => [v[5]]},
    {"name": "program$ebnf$1", "symbols": ["NL"], "postprocess": id},
    {"name": "program$ebnf$1", "symbols": [], "postprocess": () => null},
    {"name": "program$ebnf$2", "symbols": ["STORE"], "postprocess": id},
    {"name": "program$ebnf$2", "symbols": [], "postprocess": () => null},
    {"name": "program$ebnf$3", "symbols": ["NL"], "postprocess": id},
    {"name": "program$ebnf$3", "symbols": [], "postprocess": () => null},
    {"name": "program$ebnf$4", "symbols": ["LIFECYCLE"], "postprocess": id},
    {"name": "program$ebnf$4", "symbols": [], "postprocess": () => null},
    {"name": "program", "symbols": ["program$ebnf$1", "program$ebnf$2", "program$ebnf$3", "program$ebnf$4"], "postprocess": v=> ({ kind: 'program', store: v[1], lifecycle: v[3] })},
    {"name": "STORE", "symbols": [{"literal":"store"}, "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", "NL", "ASSIGNMENTS"], "postprocess": v=> ({ kind: 'top', type: 'store', assignments: v[5].children })},
    {"name": "LIFECYCLE", "symbols": [{"literal":"lifecycle"}, "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", "NL", "ACTIONS"], "postprocess": v=> ({ kind: 'top', type: 'lifecycle', actions: v[5].children })},
    {"name": "ACTIONS", "symbols": ["ACTION"], "postprocess": v=> ({ kind: 'actions', type: 'solo', children: [v[0]] })},
    {"name": "ACTIONS", "symbols": ["ACTIONS", "NL", "ACTION"], "postprocess": v=> ({ kind: 'actions', type: 'multiple', children: [...v[0].children, v[2]] })},
    {"name": "ACTION", "symbols": ["WORD", (lexer.has("assign") ? {type: "assign"} : assign), "_", "NL", "ACTION_STATEMENTS"], "postprocess": v=> ({ kind: 'action', type: v[0], statements: v[4].children })},
    {"name": "ACTION_STATEMENTS", "symbols": ["ACTION_STATEMENT"], "postprocess": v=> ({ kind: 'statements', children: [v[0]] })},
    {"name": "ACTION_STATEMENTS", "symbols": ["ACTION_STATEMENTS", "NL", "ACTION_STATEMENT"], "postprocess": v=> ({ kind: 'statements', children: [...v[0].children, v[2]] })},
    {"name": "ACTION_STATEMENT", "symbols": [{"literal":"if"}, "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", "NL", "ASSIGNMENTS"], "postprocess": v=> ({ kind: 'statement', type: 'if', assignments: v[5].children })},
    {"name": "ACTION_STATEMENT", "symbols": [{"literal":"do"}, "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", (lexer.has("word") ? {type: "word"} : word)], "postprocess": v=> ({ kind: 'statement', type: 'do', value: v[4] })},
    {"name": "ASSIGNMENTS", "symbols": ["ASSIGNMENT"], "postprocess": v => ({ kind: 'assignments', children: [v[0]] })},
    {"name": "ASSIGNMENTS", "symbols": ["ASSIGNMENTS", "NL", "ASSIGNMENT"], "postprocess": v=> ({ kind: 'assignments', children: [...v[0].children, v[2]] })},
    {"name": "ASSIGNMENT", "symbols": ["WORD", "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", "EXPR"], "postprocess": v=> ({ kind: 'assignment', type: v[0], value: v[4] })},
    {"name": "EXPR", "symbols": ["EXPR", "_", "OP", "_", "TERM"], "postprocess": v=> ({ kind: 'expression', type: 'join', left: v[0], op: v[2], right: v[4] })},
    {"name": "EXPR", "symbols": ["TERM"], "postprocess": v=> ({ kind: 'expression', type: 'term', left: v[0] })},
    {"name": "EXPR", "symbols": ["OP", "_", "TERM"]},
    {"name": "TERM", "symbols": [{"literal":"("}, "_", "EXPR", "_", {"literal":")"}], "postprocess": v=> ({ kind: 'term', type: 'expression', left: v[2] })},
    {"name": "TERM", "symbols": [{"literal":"("}, "_", {"literal":")"}], "postprocess": v => "empty parens to WIP"},
    {"name": "TERM", "symbols": ["PRIM"], "postprocess": v=> ({ kind: 'term', type: 'primitive', value: v[0] })},
    {"name": "FUNC", "symbols": ["WORD", "_", {"literal":"("}, "_", "FUNC_ARGS", "_", {"literal":")"}], "postprocess": v => ({ kind: "function", type: v[0].value, arguments: v[4].arguments })},
    {"name": "FUNC_ARGS", "symbols": ["EXPR"], "postprocess": v => ({ kind: 'arguments', type: 'single', arguments: [v[0]] })},
    {"name": "FUNC_ARGS", "symbols": ["EXPR", "_", {"literal":","}, "_", "FUNC_ARGS"], "postprocess": v => ({ kind: 'arguments', type: 'multiple', arguments: [v[0], ...v[4].arguments ] })},
    {"name": "PRIM", "symbols": ["NUM"], "postprocess": id},
    {"name": "PRIM", "symbols": ["REF"], "postprocess": id},
    {"name": "PRIM", "symbols": ["FUNC"], "postprocess": id},
    {"name": "WORD", "symbols": [(lexer.has("word") ? {type: "word"} : word)], "postprocess": v => ({ ...node('primitive', 'word'), value: v[0].value, token: v[0] })},
    {"name": "NUM", "symbols": [(lexer.has("number") ? {type: "number"} : number)], "postprocess": v => ({ ...node('primitive', 'number'), value: v[0].value, token: v[0] })},
    {"name": "REF", "symbols": [(lexer.has("ref") ? {type: "ref"} : ref)], "postprocess": v => ({ ...node('primitive', 'ref'), value: v[0].value, token: v[0]})},
    {"name": "AND", "symbols": [(lexer.has("and") ? {type: "and"} : and)], "postprocess": v => ({ ...node('primitive', 'logical'), value: "and", token: v[0] })},
    {"name": "OR", "symbols": [(lexer.has("or") ? {type: "or"} : or)], "postprocess": v => ({ ...node('primitive', 'logical'), value: "or", token: v[0] })},
    {"name": "OP", "symbols": [(lexer.has("plus") ? {type: "plus"} : plus)], "postprocess": v=> ({ ...node('operator', 'add'), value: "+", token: v[0] })},
    {"name": "OP", "symbols": [(lexer.has("minus") ? {type: "minus"} : minus)], "postprocess": v=> ({ ...node('operator', 'subtract'), value: "-", token: v[0] })},
    {"name": "OP", "symbols": [(lexer.has("multiply") ? {type: "multiply"} : multiply)], "postprocess": v=> ({ ...node('operator', 'multiply'), value: "*", token: v[0] })},
    {"name": "OP", "symbols": [(lexer.has("divide") ? {type: "divide"} : divide)], "postprocess": v=> ({ ...node('operator', 'divide'), value: "/", token: v[0] })},
    {"name": "_$ebnf$1", "symbols": [(lexer.has("space") ? {type: "space"} : space)], "postprocess": id},
    {"name": "_$ebnf$1", "symbols": [], "postprocess": () => null},
    {"name": "_", "symbols": ["_$ebnf$1"], "postprocess": v=> node('whitespace', 'optional')},
    {"name": "__$ebnf$1", "symbols": [(lexer.has("space") ? {type: "space"} : space)]},
    {"name": "__$ebnf$1", "symbols": ["__$ebnf$1", (lexer.has("space") ? {type: "space"} : space)], "postprocess": (d) => d[0].concat([d[1]])},
    {"name": "__", "symbols": ["__$ebnf$1"], "postprocess": v=> node('whitespace', 'mandatory')},
    {"name": "NL", "symbols": [(lexer.has("newline") ? {type: "newline"} : newline)], "postprocess": v=> node('whitespace', 'newline')}
  ],
  ParserStart: "main",
};

export default grammar;
