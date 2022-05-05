@preprocessor typescript
@{%
const moo = require('moo');
const lexer = moo.compile({
 number: /[0-9]+(?:\.[0-9]+)?/,
 string:  /"(?:\\["\\]|[^\n"\\])*"/,
 mutadd: "+=",
 mutsub: "-=",
 mutmul: "*=",
 mutdiv: "/=",
 lp: '(',
 rp: ')',
 lb: "[",
 rb: "]",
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
 comma: ',',
 assign: ":",
 ref: /\$\w+/,
 word: /\w+/,
 space: / +/,
 newline: { match: /\s+/, lineBreaks: true },
 tab: /[ \t]/,
 comment: /\/\/.*/,
})

const node = (kind, type) => ({ kind: kind, type: type  })
const expr = (left, right) => ({ kind: "EXPR", left, right })

%}
@lexer lexer


### Entry -----------------------------------------------------------------------------------------

main 
 -> PROGRAM  _ NL:*                             {% id %}
  | test     _ NL:*                             {% id %}

test 
 -> "__TEST__" _ "EXPR"       _ NL:? EXPR       {% v=> [v[5]] %}
  | "__TEST__" _ "ACTION"     _ NL:? ACTION     {% v=> [v[5]] %}
  | "__TEST__" _ "STORE"      _ NL:? STORE      {% v=> [v[5]] %}
  | "__TEST__" _ "MUTATION"   _ NL:? MUTATION   {% v=> [v[5]] %}
  | "__TEST__" _ "CONDITION"  _ NL:? CONDITION  {% v=> [v[5]] %}
  | "__TEST__" _ "ARRAY"      _ NL:? ARRAY      {% v=> [v[5]] %}
  | "__TEST__" _ "PRIM"       _ NL:? PRIM       {% v=> [v[5]] %}
  | "__TEST__" _ "NUM"        _ NL:? NUM        {% v=> [v[5]] %}


### Program ---------------------------------------------------------------------------------------

PROGRAM 
 -> NL:? STORE:? NL:? LIFECYCLE:?            {% v=> ({ kind: 'program', store: v[1], lifecycle: v[3] }) %}

STORE
 -> "store" _ %assign _ NL ASSIGNMENTS       {% v=> ({ kind: 'store', type: 'store', assignments: v[5] }) %}

LIFECYCLE
 -> "lifecycle" _ %assign _ NL ACTIONS       {% v=> ({ kind: 'lifecycle', type: 'lifecycle', actions: v[5] }) %}

ACTIONS
 -> ACTION                                   {% v=>  [v[0]] %}
  | ACTIONS NL ACTION                        {% v=>  [...v[0], v[2]] %}

ACTION
 -> WORD %assign _ NL ACTION_STATEMENTS      {% v=> ({ kind: 'action', type: v[0], statements: v[4] }) %}

ACTION_STATEMENTS
 -> ACTION_STATEMENT                         {% v=> [v[0]] %}
  | ACTION_STATEMENTS NL ACTION_STATEMENT    {% v=> [...v[0], v[2]] %}

ACTION_STATEMENT
 -> "if"  _ %assign _ NL EVALUATIONS         {% v=> ({ kind: 'statement', type: 'if', evaluations: v[5] }) %}
  | "do"  _ %assign _ WORD                   {% v=> ({ kind: 'statement', type: 'do', value: v[4] }) %}
  | "set" _ %assign _ NL MUTATIONS           {% v=> ({ kind: 'statement', type: 'set', operator: v[6], value: v[5] }) %}

ASSIGNMENTS
 -> ASSIGNMENT                               {% v=> [v[0]] %}
  | ASSIGNMENTS NL ASSIGNMENT                {% v=> [...v[0], v[2]] %}

ASSIGNMENT
 -> ID _ %assign _ EXPR                      {% v=> ({ kind: 'assignment', identifier: v[0], value: v[4] }) %}

EVALUATIONS
 -> EVALUATION                               {% v=> [v[0]] %}
  | EVALUATIONS NL EVALUATION                {% v=> [...v[0], v[2]] %}
 
EVALUATION
 -> ID _ %assign _ CONDITION                 {% v=> ({ kind: 'evaluation', type: 'condition', identifier: v[0], condition: v[4] }) %}
  | ID _ %assign _ EXPR                      {% v=> ({ kind: 'evaluation', type: 'expression', identifier: v[0], condition: { subconditions: [v[4]] } }) %}

CONDITION
 -> COND                                     {% v=> ({ kind: 'condition', type: null, subconditions: [v[0]] }) %}
  | CONDITION _ LOG _ COND                   {% v=> ({ kind: 'condition', type: v[2], subconditions: [...v[0].subconditions, v[4]] }) %}
  
MUTATIONS
 -> MUTATION                                 {% v=> [v[0]] %}
  | MUTATIONS NL MUTATION                    {% v=> [...v[0], v[2]] %}

MUTATION
 -> WORD _ %assign _ MUT _ EXPR              {% v=> ({ kind: 'mutation', type: v[0], value: v[6] }) %}
  | WORD _ %assign _ EXPR                    {% v=> ({ kind: 'mutation', type: v[0], value: v[4] }) %}


### Expressions -----------------------------------------------------------------------------------

EXPR
 -> EXPR _ OP _ TERM                         {% v=> ({ kind: 'expression', type: 'join', left: v[0], op: v[2], right: v[4] }) %}
  | TERM                                     {% v=> ({ kind: 'expression', type: 'term', left: v[0] }) %}

TERM
 -> "(" _ EXPR _ ")"                         {% v=> ({ kind: 'term', type: 'expression', left: v[2] }) %}
  | PRIM                                     {% v=> ({ kind: 'term', type: 'primitive', value: v[0] }) %}

FUNC
 -> WORD _ "(" _ ARGS _ ")"                  {% v=> ({ kind: "function", type: v[0].value, arguments: v[4] }) %}

ARGS
 -> EXPR                                     {% v=> ( [v[0]] ) %}
  | EXPR _ "," _ ARGS                        {% v=> ( [v[0], ...v[4]] ) %}

COND
 -> CMP _ EXPR                               {% v=> ({ kind: 'conditional', type: v[0], value: v[2] }) %}
  #| EXPR

ARRAY
  -> "[" _ ARGS _ "]"                        {% v=> ({ kind: 'array', type: 'populated', members: v[2] }) %}
   | "[" _ "]"                               {% v=> ({ kind: 'array', type: 'empty', members: [] }) %}

PRIM
 -> NUM                                      {% id %}
  | REF                                      {% id %}
  | ARRAY                                    {% id %}  
  | FUNC                                     {% id %}

 
### Syntax ----------------------------------------------------------------------------------------

WORD -> %word                                {% v=> ({ ...node('primitive', 'word'), value: v[0].value, token: v[0] }) %}

REF -> %ref                                  {% v=> ({ ...node('primitive', 'ref'), value: v[0].value, token: v[0]}) %}

ID 
  -> WORD "[" REF "]"                        {% v=> ({ ...node('primitive', 'identifier'), value: v[0].value, ref: v[2], token: v[0]}) %}
   | WORD                                    {% v=> ({ ...node('primitive', 'identifier'), value: v[0].value, ref: null, token: v[0]}) %}

NUM 
  -> %number                                 {% v=> ({ ...node('primitive', 'number'), value: v[0].value, token: v[0] }) %}
   | %minus %number                          {% v=> ({ ...node('primitive', 'number'), value: v[1].value *= -1, token: v[1] }) %}

LOG
  -> %and                                    {% v=> ({ ...node('logic', 'and'), token: v[0] }) %}
   | %or                                     {% v=> ({ ...node('logic', 'or'), token: v[0] }) %}

MUT
  -> %mutadd                                 {% v=> ({ ...node('mutation', 'add'), token: v[0] }) %}
   | %mutsub                                 {% v=> ({ ...node('mutation', 'subtract'), token: v[0] }) %}
   | %mutmul                                 {% v=> ({ ...node('mutation', 'multiply'), token: v[0] }) %}
   | %mutdiv                                 {% v=> ({ ...node('mutation', 'divide'), token: v[0] }) %}
   
CMP
  -> %lt                                     {% v=> ({ ...node('comparison', 'lt'), token: v[0] }) %}
   | %lte                                    {% v=> ({ ...node('comparison', 'lte'), token: v[0] }) %}
   | %gt                                     {% v=> ({ ...node('comparison', 'gt'), token: v[0] }) %}
   | %gte                                    {% v=> ({ ...node('comparison', 'gte'), token: v[0] }) %}

OP
  -> %plus                                   {% v=> ({ ...node('operator', 'add'), value: "+", token: v[0] }) %}
   | %minus                                  {% v=> ({ ...node('operator', 'subtract'), value: "-", token: v[0] }) %}
   | %multiply                               {% v=> ({ ...node('operator', 'multiply'), value: "*", token: v[0] }) %}
   | %divide                                 {% v=> ({ ...node('operator', 'divide'), value: "/", token: v[0] }) %}


### Whitespace --------------------------------------------------------------------------------------

_ -> %space:?                                {% v=> node('whitespace', 'optional') %}
__ -> %space:+                               {% v=> node('whitespace', 'mandatory') %}
NL -> %newline                               {% v=> node('whitespace', 'newline') %}
