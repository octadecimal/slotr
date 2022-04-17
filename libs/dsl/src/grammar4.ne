@{%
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
%}

@lexer lexer

process
  -> if

if
  -> %word _ %assign _ condition

conditions
  -> condition
   | conditions condition

condition
  -> expression
   | condition _ cmp _ expression
   | LP condition _ cmp _ expression RP

expression
  -> expr
   | expression expr

expr
  -> primitive
   | expr op expr
   | op:? LP expr RP

primitive
  -> %number                 {% v=> ({ type: 'number' }) %}
   | %ref                    {% v=> ({ type: 'ref' }) %}


### Operators ---------------------------------------------------------------------------------------

op
 -> _ %plus _                 {% v => ({ kind: 'operator', value: 'plus' } ) %}
  | _ %minus _                {% v => ({ kind: 'operator', value: 'minus' } ) %}
  | _ %multiply _             {% v => ({ kind: 'operator', value: 'multiply' } ) %}
  | _ %divide _               {% v => ({ kind: 'operator', value: 'divide' } ) %}

cmp
 -> _ %and _
  | _ %or _
  | _ %lt _
  | _ %gt _
  | _ %lte _
  | _ %gte _


### Scope -------------------------------------------------------------------------------------------

LB -> _ %lb _
RB -> _ %rb _
LP -> _ %lp _
RP -> _ %rp _


### Whitespace --------------------------------------------------------------------------------------

_  -> %space:?                {% v=> 'ws' %}
__ -> %space:+                {% v=> 'ws' %}
NL -> %newline                {% v=> ({ kind: 'newline' }) %}
