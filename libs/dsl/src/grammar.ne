@{%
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
%}
@lexer lexer

statements 
    -> statement
     | statement %NL statements

statement
  -> %DO _ %assign _ %word {%
      data => ({
        type: 'do',
        left: data[0],
        right: data[4]
      })
    %}

expr
  -> %number          {% id %}
   | %word            {% id %}

_ 
  -> %WS:*

__ 
  -> %WS:+