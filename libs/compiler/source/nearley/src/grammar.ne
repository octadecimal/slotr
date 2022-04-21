@preprocessor typescript

@{%
const moo = require('moo');
const lexer = moo.compile({
 number: /(?:\-?)[0-9]+(?:\.[0-9]+)?/,
 string:  /"(?:\\["\\]|[^\n"\\])*"/,
 assign: ':',
 lp: '(',
 rp: ')',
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

const node = (kind, type) => ({ kind: kind, type: type  })
const expr = (left, right) => ({ kind: "EXPR", left, right })

%}
@lexer lexer


### Entry -----------------------------------------------------------------------------------------

main 
  -> program _ NL:* {% id %}
   | test _ NL:*    {% id %}

#main -> FUNC {% id %}


### Testing ---------------------------------------------------------------------------------------

test 
   -> "__TEST__" _ "EXPR" _ NL:? EXPR {% v => v[5] %}
    | "__TEST__" _ "FUNC" _ NL:? FUNC {% v => v[5] %}


### Program ---------------------------------------------------------------------------------------

program -> FUNC

STORE
   -> "store" _ ":" _ EXPR


### Expressions -----------------------------------------------------------------------------------

# Expression
# An expression is a collection of one or more terms that can be expressed and reduced to a single numeric value.
EXPR
   # An expression followed by an expression term joined by an operation.
  -> EXPR _ OP:? _ TERM {% v=> ({ kind: 'expression', type: 'join', left: v[0], op: v[2], right: v[4] }) %}
  
   # A single term.
   | TERM {% v=> ({ kind: 'expression', type: 'term', left: v[0] }) %}


# Expression term
# A term is an individual component of a parent expression.
TERM
   # A nested expression surrounded in parenthesis.
  -> "(" _ EXPR _ ")" {% v=> ({ kind: 'term', type: 'expression', left: v[2] }) %}
  
   # An empty set of parenthesis.
   | "(" _ ")" {% v => "empty parens to WIP" %}
   
   # Any primitive literal.
   | PRIM {% v=> ({ kind: 'term', type: 'primitive', value: v[0] }) %}

# Function
# Accepts zero or more expressions, each as an individual argument.
FUNC
 -> WORD _ "(" _ (TERM _):* _ ")" {% v => ({ kind: "function", type: v[0].value, args: v[4].map(a => a[0]) }) %}
 

### Syntax ----------------------------------------------------------------------------------------

# Primitives
PRIM
   -> NUM		{% id %}
    | REF		{% id %}
	  | FUNC		{% id %}

# Word literal
WORD -> %word	{% v => ({ ...node('primitive', 'word'), value: v[0].value, token: v[0] }) %}

# Number literal
NUM -> %number	{% v => ({ ...node('primitive', 'number'), value: v[0].value, token: v[0] }) %}

# Reference
REF -> %ref     {% v => ({ ...node('primitive', 'ref'), value: v[0].value, token: v[0]}) %}

# Logical AND
AND -> %and		{% v => ({ ...node('primitive', 'logical'), value: "and", token: v[0] }) %}

# Logical OR
OR -> %or		{% v => ({ ...node('primitive', 'logical'), value: "or", token: v[0] }) %}

# Operators
OP
   -> %plus		{% v=> ({ ...node('operator', 'add'), value: "+", token: v[0] }) %}
    | %minus		{% v=> ({ ...node('operator', 'subtract'), value: "-", token: v[0] }) %}
    | %multiply		{% v=> ({ ...node('operator', 'multiply'), value: "*", token: v[0] }) %}
    | %divide		{% v=> ({ ...node('operator', 'divide'), value: "/", token: v[0] }) %}


### Whitespace --------------------------------------------------------------------------------------

_  -> %space:?                {% v=> node('whitespace', 'optional') %}
__ -> %space:+                {% v=> node('whitespace', 'mandatory') %}
NL -> %newline                {% v=> node('whitespace', 'newline') %}
