@{%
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
%}

@lexer lexer

run
 -> store    

store
 -> %store _ %assign _ NL statements {% v => ({ type: 'store', statements: v[5] }) %}

exprs
 -> expr
  | exprs _ expr _

expr
 -> _ op:? _ %number
  | _ number _ op _ number _
  | _ op _ %lparen _ number _ op _ number _ %rparen _

op
 -> %plus
  | %minus

#process
 #-> (statement):*    {% v => v[0].map(d => d[0]) %}

statements
 -> statement:*       {% v => v[0] %}

statement
 -> _ primitive _ NL    {% v => v[1] %}
  | assignment _ NL     {% v => v[0] %}

assignment
 -> _ word _ %assign _ number  {% v=> ( { type: 'assign', left: v[1], right: v[5] } ) %}

expressions
 -> expression _ union _
  | expressions expression _

expression
 -> _ modifier _ primitive _
  | _ %lparen _ modifier _ primitive _ %rparen _

union
 -> %and
  | %or

primitive
 -> number      {% id %}
  | word       {% id %}

modifier
 -> %not
  | %lt
  | %lte
  | %gt
  | %gte

lte
 -> %lte         {% id %}

word
 -> %word         {% id %}
 
number
 -> %number      {% id %}

_
 -> %space:?      {% v=> 'OPTSPACE' %}

__
 -> %space:+      {% v => 'MANSPACE' %}

NL
 -> %newline
