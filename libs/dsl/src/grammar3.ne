@{%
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
%}

@lexer lexer

process
  -> store {% id %}

store
  -> (NL):? "store" _ %assign _ (NL):+ (assignment (NL):?):*
                              {% v => ({ kind: 'store', assignments: v[6].map(a => a[0] ) }) %}

assignment
  -> %word _ %assign _ exprs  {% v => ({ kind: 'assignment', left: v[0], right: v[4][0] }) %}


### Expressions -------------------------------------------------------------------------------------

exprs 
  -> expr                     {% id %}
   | exprs _ expr             {% v=> ({ kind: 'expr', left: v[0][0] ? v[0][0] : v[0], right: v[2][0] }) %}
   | LP _ exprs _ RP          {% v=> ({ kind: 'expr', left: v[2][0] ? v[2][0] : v[2] }) %}

expr 
  -> number 
   | ref
   | func
   | array
   | math

math_token
  -> number                   {% id %}
   | ref                      {% id %}
   | exprs                    {% id %}

math
  -> _ op _ math_token _      {% v=> v.filter(d => d !== "MANSPACE" && d !== "OPTSPACE") %}


### Primitives --------------------------------------------------------------------------------------

number 
  -> %number                  {% v => ({ kind: 'primitive', ...v[0] }) %}

word 
  -> %word                    {% v => ({ kind: 'primitive', ...v[0] }) %}

ref 
  -> %ref                     {% v => ({ kind: 'primitive', ...v[0] }) %}

array
  -> LB _ RB                  {% v => ({ kind: 'primitive', type: 'array', items: [] }) %}
   | LB _ exprs _ RB          {% v => ({ kind: 'primitive', type: 'array', items: v[2] }) %}

func
  -> word _ LP  _ RP          {% v => ({ kind: 'primitive', type: 'function', identifier: v[0], args: [] }) %}
   | word _ LP _ exprs _ RP   {% v => ({ kind: 'primitive', type: 'function',identifier: v[0], args: v[4] }) %}


### Operators ---------------------------------------------------------------------------------------

op
 -> _ %plus _                 {% v => ({ kind: 'operator', value: 'plus' } ) %}
  | _ %minus _                {% v => ({ kind: 'operator', value: 'minus' } ) %}
  | _ %multiply _             {% v => ({ kind: 'operator', value: 'multiply' } ) %}
  | _ %divide _               {% v => ({ kind: 'operator', value: 'divide' } ) %}


### Scope -------------------------------------------------------------------------------------------

LB -> _ %lb _
RB -> _ %rb _
LP -> _ %lp _
RP -> _ %rp _


### Whitespace --------------------------------------------------------------------------------------

_  -> %space:?                {% v=> 'OPTSPACE' %}
__ -> %space:+                {% v=> 'MANSPACE' %}
NL -> %newline                {% v=> ({ kind: 'newline' }) %}
