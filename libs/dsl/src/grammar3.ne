@{%
const moo = require('moo');
const lexer = moo.compile({
 number: /(?:\-?)[0-9]+(?:\.[0-9]+)?/,
 string:  /"(?:\\["\\]|[^\n"\\])*"/,
 store: 'store',
 keyword: ['do', 'if'],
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
  -> store (NL):+ lifecycle
                              {% v => ({ kind: 'model', store: v[0], lifecycle: v[2] }) %}

store
  -> (NL):? "store" _ %assign _ (NL):+ (assignment (NL):?):*
                              {% v => ({ kind: 'store', assignments: v[6].map(a => a[0] ) }) %}

lifecycle
  -> (NL):? "lifecycle" _ %assign _ (NL):+ (action):*
                             {% v => ({ kind: 'lifecycle', actions: v[6].map(a => a[0]) }) %}

action
  -> word _ %assign _ (NL):+ _ (action_statement):* 
                             {% v => ({ kind: 'action', name: v[0], statements: v[6].map(d => d[0]) }) %}

action_statement
  -> "do" _ %assign _ word (NL):+
                             {% v => ({ kind: 'action_statement', type: 'do', left: v[0], right: v[4] }) %}
   | "params" _ %assign _ (NL):+ _ (assignment):*
                             {% v=> ({ kind: 'action_statement', type: 'params', statements: v[6].map(d=>d[0]) }) %}

assignment
  -> word _ %assign _ exprs _ (NL):? {% v => ({ kind: 'assignment', left: v[0], right: v[4][0] }) %}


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

_  -> %space:?                {% v=> null %}
__ -> %space:+                {% v=> null %}
NL -> %newline                {% v=> ({ kind: 'newline' }) %}
