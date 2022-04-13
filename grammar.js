// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
(function () {
function id(x) { return x[0]; }

const moo = require('moo');
const lexer = moo.compile({
 store: 'store',
 number: /(?:\+|-?)[0-9]+(?:\.[0-9]+)?/,
 assign: ':',
 lparen: '(',
 rparen: ')',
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
 word: /\w+/,
 space: / +/,
 newline: { match: /\s+/, lineBreaks: true },
 comment: /\/\/.*/,
})
var grammar = {
    Lexer: lexer,
    ParserRules: [
    {"name": "run", "symbols": ["store"]},
    {"name": "store", "symbols": [(lexer.has("store") ? {type: "store"} : store), "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", "NL", "statements"], "postprocess": v => ({ type: 'store', statements: v[5] })},
    {"name": "exprs", "symbols": ["expr"]},
    {"name": "exprs", "symbols": ["exprs", "_", "expr", "_"]},
    {"name": "expr$ebnf$1", "symbols": ["op"], "postprocess": id},
    {"name": "expr$ebnf$1", "symbols": [], "postprocess": function(d) {return null;}},
    {"name": "expr", "symbols": ["_", "expr$ebnf$1", "_", (lexer.has("number") ? {type: "number"} : number)]},
    {"name": "expr", "symbols": ["_", "number", "_", "op", "_", "number", "_"]},
    {"name": "expr", "symbols": ["_", "op", "_", (lexer.has("lparen") ? {type: "lparen"} : lparen), "_", "number", "_", "op", "_", "number", "_", (lexer.has("rparen") ? {type: "rparen"} : rparen), "_"]},
    {"name": "op", "symbols": [(lexer.has("plus") ? {type: "plus"} : plus)]},
    {"name": "op", "symbols": [(lexer.has("minus") ? {type: "minus"} : minus)]},
    {"name": "statements$ebnf$1", "symbols": []},
    {"name": "statements$ebnf$1", "symbols": ["statements$ebnf$1", "statement"], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "statements", "symbols": ["statements$ebnf$1"], "postprocess": v => v[0]},
    {"name": "statement", "symbols": ["_", "primitive", "_", "NL"], "postprocess": v => v[1]},
    {"name": "statement", "symbols": ["assignment", "_", "NL"], "postprocess": v => v[0]},
    {"name": "assignment", "symbols": ["_", "word", "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", "number"], "postprocess": v=> ( { type: 'assign', left: v[1], right: v[5] } )},
    {"name": "expressions", "symbols": ["expression", "_", "union", "_"]},
    {"name": "expressions", "symbols": ["expressions", "expression", "_"]},
    {"name": "expression", "symbols": ["_", "modifier", "_", "primitive", "_"]},
    {"name": "expression", "symbols": ["_", (lexer.has("lparen") ? {type: "lparen"} : lparen), "_", "modifier", "_", "primitive", "_", (lexer.has("rparen") ? {type: "rparen"} : rparen), "_"]},
    {"name": "union", "symbols": [(lexer.has("and") ? {type: "and"} : and)]},
    {"name": "union", "symbols": [(lexer.has("or") ? {type: "or"} : or)]},
    {"name": "primitive", "symbols": ["number"], "postprocess": id},
    {"name": "primitive", "symbols": ["word"], "postprocess": id},
    {"name": "modifier", "symbols": [(lexer.has("not") ? {type: "not"} : not)]},
    {"name": "modifier", "symbols": [(lexer.has("lt") ? {type: "lt"} : lt)]},
    {"name": "modifier", "symbols": [(lexer.has("lte") ? {type: "lte"} : lte)]},
    {"name": "modifier", "symbols": [(lexer.has("gt") ? {type: "gt"} : gt)]},
    {"name": "modifier", "symbols": [(lexer.has("gte") ? {type: "gte"} : gte)]},
    {"name": "lte", "symbols": [(lexer.has("lte") ? {type: "lte"} : lte)], "postprocess": id},
    {"name": "word", "symbols": [(lexer.has("word") ? {type: "word"} : word)], "postprocess": id},
    {"name": "number", "symbols": [(lexer.has("number") ? {type: "number"} : number)], "postprocess": id},
    {"name": "_$ebnf$1", "symbols": [(lexer.has("space") ? {type: "space"} : space)], "postprocess": id},
    {"name": "_$ebnf$1", "symbols": [], "postprocess": function(d) {return null;}},
    {"name": "_", "symbols": ["_$ebnf$1"], "postprocess": v=> 'OPTSPACE'},
    {"name": "__$ebnf$1", "symbols": [(lexer.has("space") ? {type: "space"} : space)]},
    {"name": "__$ebnf$1", "symbols": ["__$ebnf$1", (lexer.has("space") ? {type: "space"} : space)], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "__", "symbols": ["__$ebnf$1"], "postprocess": v => 'MANSPACE'},
    {"name": "NL", "symbols": [(lexer.has("newline") ? {type: "newline"} : newline)]}
]
  , ParserStart: "run"
}
if (typeof module !== 'undefined'&& typeof module.exports !== 'undefined') {
   module.exports = grammar;
} else {
   window.grammar = grammar;
}
})();
