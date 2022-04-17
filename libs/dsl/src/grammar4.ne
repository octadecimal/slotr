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
  -> DECL _ condition

conditions
  -> condition
   | conditions condition

condition
  -> expression
   | condition _ CMP _ expression
   | LP condition _ CMP _ expression RP

expressions
  -> expression
   | expressions expression

expression
  -> primitive
   | expression OP expression
   | OP:? LP expression RP


primitive
  -> %number                 {% v=> ({ type: 'number' }) %}
   | %ref                    {% v=> ({ type: 'ref' }) %}


### Syntax ----------------------------------------------------------------------------------------

OP
 -> _ %plus _                 {% v => ({ kind: 'operator', value: 'plus' } ) %}
  | _ %minus _                {% v => ({ kind: 'operator', value: 'minus' } ) %}
  | _ %multiply _             {% v => ({ kind: 'operator', value: 'multiply' } ) %}
  | _ %divide _               {% v => ({ kind: 'operator', value: 'divide' } ) %}

CMP
 -> _ %and _
  | _ %or _
  | _ %lt _
  | _ %gt _
  | _ %lte _
  | _ %gte _

DECL
  -> _ %word _ %assign _


### Scope -------------------------------------------------------------------------------------------

LB -> _ %lb _
RB -> _ %rb _
LP -> _ %lp _
RP -> _ %rp _


### Whitespace --------------------------------------------------------------------------------------

_  -> %space:?                {% v=> 'ws' %}
__ -> %space:+                {% v=> 'ws' %}
NL -> %newline                {% v=> ({ kind: 'newline' }) %}
