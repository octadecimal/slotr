// Generated automatically by nearley, version 2.20.1
// http://github.com/Hardmath123/nearley
(function () {
function id(x) { return x[0]; }

  const moo = require('moo')

  const rules = {
    WS:      /[ \t]+/,
    comment: /\/\/.*?$/,
    number:  /0|[1-9][0-9]*/,
    DO: 'do',
    word: /\w+/,
    assign: ':',
    lparen:  '(',
    rparen:  ')',
    keyword: ['wow'],
    NL:      { match: /[\r\n]+/, lineBreaks: true },
  }

  const lexer = moo.compile(rules)
var grammar = {
    Lexer: lexer,
    ParserRules: [
    {"name": "statements", "symbols": ["statement"]},
    {"name": "statements", "symbols": ["statement", (lexer.has("NL") ? {type: "NL"} : NL), "statements"]},
    {"name": "statement", "symbols": [(lexer.has("DO") ? {type: "DO"} : DO), "_", (lexer.has("assign") ? {type: "assign"} : assign), "_", (lexer.has("word") ? {type: "word"} : word)], "postprocess": 
        data => ({
          type: 'do',
          left: data[0],
          right: data[4]
        })
            },
    {"name": "expr", "symbols": [(lexer.has("number") ? {type: "number"} : number)], "postprocess": id},
    {"name": "expr", "symbols": [(lexer.has("word") ? {type: "word"} : word)], "postprocess": id},
    {"name": "_$ebnf$1", "symbols": []},
    {"name": "_$ebnf$1", "symbols": ["_$ebnf$1", (lexer.has("WS") ? {type: "WS"} : WS)], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "_", "symbols": ["_$ebnf$1"]},
    {"name": "__$ebnf$1", "symbols": [(lexer.has("WS") ? {type: "WS"} : WS)]},
    {"name": "__$ebnf$1", "symbols": ["__$ebnf$1", (lexer.has("WS") ? {type: "WS"} : WS)], "postprocess": function arrpush(d) {return d[0].concat([d[1]]);}},
    {"name": "__", "symbols": ["__$ebnf$1"]}
]
  , ParserStart: "statements"
}
if (typeof module !== 'undefined'&& typeof module.exports !== 'undefined') {
   module.exports = grammar;
} else {
   window.grammar = grammar;
}
})();
