// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
(function () {
function id(x) { return x[0]; }

const moo = require('moo');
const lexer = moo.compile({
 number: /(?:\-?)[0-9]+(?:\.[0-9]+)?/,
 string:  /"(?:\\["\\]|[^\n"\\])*"/,
 store: 'store',
 keyword: ['do', 'if', 'source'],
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
    {"name": "process", "symbols": ["store"], "postprocess": id},
    {"name": "store$ebnf$1$subexpression$1", "symbols": ["NL"]},
    {"name": "store$ebnf$1", "symbols": ["store$ebnf$1$subexpression$1"], "postprocess": id},
    {"name": "store$ebnf$1", "symbols": [], "postprocess": function(d) {return null;}},
    {"name": "store$ebnf$2$subexpression$1", "symbols": ["NL"]},
    {"name": "store$ebnf$2", "symbols": ["store$ebnf$2$subexpression$1"]},
    {"name": "store$ebnf$2$subexpression$2", "symbols": ["NL"]},
    {"name": "store$ebnf$2", "symbols": ["store$ebnf$2", "store$ebnf$2$subexpression$2"], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "store$ebnf$3", "symbols": []},
    {"name": "store$ebnf$3$subexpression$1$ebnf$1$subexpression$1", "symbols": ["NL"]},
    {"name": "store$ebnf$3$subexpression$1$ebnf$1", "symbols": ["store$ebnf$3$subexpression$1$ebnf$1$subexpression$1"], "postprocess": id},
    {"name": "store$ebnf$3$subexpression$1$ebnf$1", "symbols": [], "postprocess": function(d) {return null;}},
    {"name": "store$ebnf$3$subexpression$1", "symbols": ["assignment", "store$ebnf$3$subexpression$1$ebnf$1"]},
    {"name": "store$ebnf$3", "symbols": ["store$ebnf$3", "store$ebnf$3$subexpression$1"], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "store", "symbols": ["store$ebnf$1", {"literal":"store"}, "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", "store$ebnf$2", "store$ebnf$3"], "postprocess": v => ({ kind: 'store', assignments: v[6].map(a => a[0] ) })},
    {"name": "assignment", "symbols": [(lexer.has("word") ? {type: "word"} : word), "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", "exprs"], "postprocess": v => ({ kind: 'assignment', left: v[0], right: v[4][0] })},
    {"name": "exprs", "symbols": ["expr"], "postprocess": id},
    {"name": "exprs", "symbols": ["exprs", "_", "expr"], "postprocess": v=> ({ kind: 'expr', left: v[0][0] ? v[0][0] : v[0], right: v[2][0] })},
    {"name": "exprs", "symbols": ["LP", "_", "exprs", "_", "RP"], "postprocess": v=> ({ kind: 'expr', left: v[2][0] ? v[2][0] : v[2] })},
    {"name": "expr", "symbols": ["number"]},
    {"name": "expr", "symbols": ["ref"]},
    {"name": "expr", "symbols": ["func"]},
    {"name": "expr", "symbols": ["array"]},
    {"name": "expr", "symbols": ["math"]},
    {"name": "math_token", "symbols": ["number"], "postprocess": id},
    {"name": "math_token", "symbols": ["ref"], "postprocess": id},
    {"name": "math_token", "symbols": ["exprs"], "postprocess": id},
    {"name": "math", "symbols": ["_", "op", "_", "math_token", "_"], "postprocess": v=> v.filter(d => d !== "MANSPACE" && d !== "OPTSPACE")},
    {"name": "number", "symbols": [(lexer.has("number") ? {type: "number"} : number)], "postprocess": v => ({ kind: 'primitive', ...v[0] })},
    {"name": "word", "symbols": [(lexer.has("word") ? {type: "word"} : word)], "postprocess": v => ({ kind: 'primitive', ...v[0] })},
    {"name": "ref", "symbols": [(lexer.has("ref") ? {type: "ref"} : ref)], "postprocess": v => ({ kind: 'primitive', ...v[0] })},
    {"name": "array", "symbols": ["LB", "_", "RB"], "postprocess": v => ({ kind: 'primitive', type: 'array', items: [] })},
    {"name": "array", "symbols": ["LB", "_", "exprs", "_", "RB"], "postprocess": v => ({ kind: 'primitive', type: 'array', items: v[2] })},
    {"name": "func", "symbols": ["word", "_", "LP", "_", "RP"], "postprocess": v => ({ kind: 'primitive', type: 'function', identifier: v[0], args: [] })},
    {"name": "func", "symbols": ["word", "_", "LP", "_", "exprs", "_", "RP"], "postprocess": v => ({ kind: 'primitive', type: 'function',identifier: v[0], args: v[4] })},
    {"name": "op", "symbols": ["_", (lexer.has("plus") ? {type: "plus"} : plus), "_"], "postprocess": v => ({ kind: 'operator', value: 'plus' } )},
    {"name": "op", "symbols": ["_", (lexer.has("minus") ? {type: "minus"} : minus), "_"], "postprocess": v => ({ kind: 'operator', value: 'minus' } )},
    {"name": "op", "symbols": ["_", (lexer.has("multiply") ? {type: "multiply"} : multiply), "_"], "postprocess": v => ({ kind: 'operator', value: 'multiply' } )},
    {"name": "op", "symbols": ["_", (lexer.has("divide") ? {type: "divide"} : divide), "_"], "postprocess": v => ({ kind: 'operator', value: 'divide' } )},
    {"name": "LB", "symbols": ["_", (lexer.has("lb") ? {type: "lb"} : lb), "_"]},
    {"name": "RB", "symbols": ["_", (lexer.has("rb") ? {type: "rb"} : rb), "_"]},
    {"name": "LP", "symbols": ["_", (lexer.has("lp") ? {type: "lp"} : lp), "_"]},
    {"name": "RP", "symbols": ["_", (lexer.has("rp") ? {type: "rp"} : rp), "_"]},
    {"name": "_$ebnf$1", "symbols": [(lexer.has("space") ? {type: "space"} : space)], "postprocess": id},
    {"name": "_$ebnf$1", "symbols": [], "postprocess": function(d) {return null;}},
    {"name": "_", "symbols": ["_$ebnf$1"], "postprocess": v=> 'OPTSPACE'},
    {"name": "__$ebnf$1", "symbols": [(lexer.has("space") ? {type: "space"} : space)]},
    {"name": "__$ebnf$1", "symbols": ["__$ebnf$1", (lexer.has("space") ? {type: "space"} : space)], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "__", "symbols": ["__$ebnf$1"], "postprocess": v=> 'MANSPACE'},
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
