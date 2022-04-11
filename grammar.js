// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
(function () {
function id(x) { return x[0]; }

const moo = require('moo');
const lexer = moo.compile({
	number: /(?:\+|-?)[0-9]+(?:\.[0-9]+)?/,
	assign: ':',
	'true': 'true',
	'false': 'false',
	'null': 'null',
	word: /\w+/,
	space: / +/,
	newline: { match: /\s+/, lineBreaks: true },
	comment: /\/\/.*/,
})
var grammar = {
    Lexer: lexer,
    ParserRules: [
    {"name": "process", "symbols": ["main"], "postprocess": id},
    {"name": "main$ebnf$1", "symbols": ["store"], "postprocess": id},
    {"name": "main$ebnf$1", "symbols": [], "postprocess": function(d) {return null;}},
    {"name": "main$ebnf$2", "symbols": ["lifecycle"], "postprocess": id},
    {"name": "main$ebnf$2", "symbols": [], "postprocess": function(d) {return null;}},
    {"name": "main", "symbols": ["main$ebnf$1", "main$ebnf$2"]},
    {"name": "store", "symbols": [{"literal":"store"}, "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", (lexer.has("newline") ? {type: "newline"} : newline), "statements"]},
    {"name": "lifecycle", "symbols": [{"literal":"lifecycle"}, "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", (lexer.has("newline") ? {type: "newline"} : newline), "statements"]},
    {"name": "statements", "symbols": ["statement"]},
    {"name": "statements", "symbols": ["statements", "_", "statements"]},
    {"name": "statement", "symbols": ["assignment"]},
    {"name": "assignment", "symbols": [(lexer.has("word") ? {type: "word"} : word), "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", "value", (lexer.has("newline") ? {type: "newline"} : newline)]},
    {"name": "value", "symbols": ["number"], "postprocess": id},
    {"name": "value", "symbols": ["boolean"], "postprocess": id},
    {"name": "value", "symbols": ["nil"], "postprocess": id},
    {"name": "value", "symbols": [(lexer.has("comment") ? {type: "comment"} : comment)], "postprocess": v => v[0].type},
    {"name": "word", "symbols": [(lexer.has("word") ? {type: "word"} : word)], "postprocess": id},
    {"name": "number", "symbols": [(lexer.has("number") ? {type: "number"} : number)], "postprocess": v => +v[0].value},
    {"name": "boolean", "symbols": [(lexer.has("true") ? {type: "true"} : true)], "postprocess": v => true},
    {"name": "boolean", "symbols": [(lexer.has("false") ? {type: "false"} : false)], "postprocess": v => false},
    {"name": "nil", "symbols": [(lexer.has("null") ? {type: "null"} : null)], "postprocess": v => null},
    {"name": "_", "symbols": [(lexer.has("space") ? {type: "space"} : space)], "postprocess": v=> void 0},
    {"name": "_", "symbols": [], "postprocess": v=> void 0},
    {"name": "__", "symbols": [(lexer.has("space") ? {type: "space"} : space)], "postprocess": v=> ' '}
]
  , ParserStart: "process"
}
if (typeof module !== 'undefined'&& typeof module.exports !== 'undefined') {
   module.exports = grammar;
} else {
   window.grammar = grammar;
}
})();
