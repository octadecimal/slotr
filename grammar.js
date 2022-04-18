// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
(function () {
function id(x) { return x[0]; }

const moo = require('moo');
const lexer = moo.compile({
 number: /(?:\-?)[0-9]+(?:\.[0-9]+)?/,
 string:  /"(?:\\["\\]|[^\n"\\])*"/,
 assign: ':',
 lp: '(',
 rp: ')',
 lb: '[',
 rb: ']',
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
 ref: /\$\w+/,
 word: /\w+/,
 space: / +/,
 newline: { match: /\s+/, lineBreaks: true },
 tab: /[ \t]/,
 comment: /\/\/.*/,
})
var grammar = {
    Lexer: lexer,
    ParserRules: [
    {"name": "process", "symbols": ["program"]},
    {"name": "process", "symbols": ["debugger"]},
    {"name": "program", "symbols": [{"literal":"store"}, "_", (lexer.has("assign") ? {type: "assign"} : assign)]},
    {"name": "debugger$ebnf$1", "symbols": ["NL"], "postprocess": id},
    {"name": "debugger$ebnf$1", "symbols": [], "postprocess": function(d) {return null;}},
    {"name": "debugger$ebnf$2", "symbols": ["NL"], "postprocess": id},
    {"name": "debugger$ebnf$2", "symbols": [], "postprocess": function(d) {return null;}},
    {"name": "debugger$ebnf$3", "symbols": []},
    {"name": "debugger$ebnf$3", "symbols": ["debugger$ebnf$3", "debug"], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "debugger", "symbols": ["debugger$ebnf$1", {"literal":"DEBUG"}, "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", "debugger$ebnf$2", "_", "debugger$ebnf$3"]},
    {"name": "debug$ebnf$1", "symbols": ["expressions"]},
    {"name": "debug$ebnf$1", "symbols": ["debug$ebnf$1", "expressions"], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "debug$ebnf$2", "symbols": []},
    {"name": "debug$ebnf$2", "symbols": ["debug$ebnf$2", "NL"], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "debug", "symbols": [{"literal":"EXPR"}, "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", "debug$ebnf$1", "_", "debug$ebnf$2"]},
    {"name": "debug$ebnf$3", "symbols": ["conditions"]},
    {"name": "debug$ebnf$3", "symbols": ["debug$ebnf$3", "conditions"], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "debug$ebnf$4", "symbols": []},
    {"name": "debug$ebnf$4", "symbols": ["debug$ebnf$4", "NL"], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "debug", "symbols": [{"literal":"COND"}, "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", "debug$ebnf$3", "_", "debug$ebnf$4"]},
    {"name": "if", "symbols": ["DECL", "_", "condition"]},
    {"name": "conditions", "symbols": ["condition"]},
    {"name": "conditions", "symbols": ["conditions", "condition"]},
    {"name": "condition", "symbols": ["expression"]},
    {"name": "condition", "symbols": ["condition", "_", "CMP", "_", "expression"]},
    {"name": "condition", "symbols": ["LP", "condition", "_", "CMP", "_", "expression", "RP"]},
    {"name": "expressions", "symbols": ["expression"]},
    {"name": "expressions", "symbols": ["expressions", "expression"]},
    {"name": "expression", "symbols": ["primitive"]},
    {"name": "expression", "symbols": ["expression", "OP", "expression"]},
    {"name": "expression$ebnf$1", "symbols": ["OP"], "postprocess": id},
    {"name": "expression$ebnf$1", "symbols": [], "postprocess": function(d) {return null;}},
    {"name": "expression", "symbols": ["expression$ebnf$1", "LP", "expression", "RP"]},
    {"name": "primitive", "symbols": [(lexer.has("number") ? {type: "number"} : number)], "postprocess": v=> ({ type: 'number' })},
    {"name": "primitive", "symbols": [(lexer.has("ref") ? {type: "ref"} : ref)], "postprocess": v=> ({ type: 'ref' })},
    {"name": "OP", "symbols": ["_", (lexer.has("plus") ? {type: "plus"} : plus), "_"], "postprocess": v => ({ kind: 'operator', value: 'plus' } )},
    {"name": "OP", "symbols": ["_", (lexer.has("minus") ? {type: "minus"} : minus), "_"], "postprocess": v => ({ kind: 'operator', value: 'minus' } )},
    {"name": "OP", "symbols": ["_", (lexer.has("multiply") ? {type: "multiply"} : multiply), "_"], "postprocess": v => ({ kind: 'operator', value: 'multiply' } )},
    {"name": "OP", "symbols": ["_", (lexer.has("divide") ? {type: "divide"} : divide), "_"], "postprocess": v => ({ kind: 'operator', value: 'divide' } )},
    {"name": "CMP", "symbols": ["_", (lexer.has("and") ? {type: "and"} : and), "_"]},
    {"name": "CMP", "symbols": ["_", (lexer.has("or") ? {type: "or"} : or), "_"]},
    {"name": "CMP", "symbols": ["_", (lexer.has("lt") ? {type: "lt"} : lt), "_"]},
    {"name": "CMP", "symbols": ["_", (lexer.has("gt") ? {type: "gt"} : gt), "_"]},
    {"name": "CMP", "symbols": ["_", (lexer.has("lte") ? {type: "lte"} : lte), "_"]},
    {"name": "CMP", "symbols": ["_", (lexer.has("gte") ? {type: "gte"} : gte), "_"]},
    {"name": "DECL", "symbols": ["_", (lexer.has("word") ? {type: "word"} : word), "_", (lexer.has("assign") ? {type: "assign"} : assign), "_"]},
    {"name": "LB", "symbols": ["_", (lexer.has("lb") ? {type: "lb"} : lb), "_"]},
    {"name": "RB", "symbols": ["_", (lexer.has("rb") ? {type: "rb"} : rb), "_"]},
    {"name": "LP", "symbols": ["_", (lexer.has("lp") ? {type: "lp"} : lp), "_"]},
    {"name": "RP", "symbols": ["_", (lexer.has("rp") ? {type: "rp"} : rp), "_"]},
    {"name": "_$ebnf$1", "symbols": [(lexer.has("space") ? {type: "space"} : space)], "postprocess": id},
    {"name": "_$ebnf$1", "symbols": [], "postprocess": function(d) {return null;}},
    {"name": "_", "symbols": ["_$ebnf$1"], "postprocess": v=> 'ws'},
    {"name": "__$ebnf$1", "symbols": [(lexer.has("space") ? {type: "space"} : space)]},
    {"name": "__$ebnf$1", "symbols": ["__$ebnf$1", (lexer.has("space") ? {type: "space"} : space)], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "__", "symbols": ["__$ebnf$1"], "postprocess": v=> 'ws'},
    {"name": "NL", "symbols": [(lexer.has("newline") ? {type: "newline"} : newline)], "postprocess": v=> ({ kind: 'newline' })}
]
  , ParserStart: "process"
}
if (typeof module !== 'undefined'&& typeof module.exports !== 'undefined') {
   module.exports = grammar;
} else {
   window.grammar = grammar;
}
})();
