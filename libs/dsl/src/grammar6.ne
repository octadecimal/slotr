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

%}
@lexer lexer


### Entry -----------------------------------------------------------------------------------------

main -> FUNC


### Program ---------------------------------------------------------------------------------------

STORE
   -> "store" _ ":" _ EXPR


### Expressions -----------------------------------------------------------------------------------

# Expression
# An expression is a collection of one or more terms that can be expressed and reduced to a single numeric value.
EXPR
   # An expression followed by an expression term.
  -> EXPR _ "+" _ TERM
  
   # A single term.
   | TERM 		{% id %}


# Expression term
# A term is an individual component of a parent expression.
TERM
   # A nested expression surrounded in parenthesis.
  -> "(" _ EXPR _ ")"
  
   # An empty set of parenthesis.
   | "(" _ ")"
   
   # Any primitive literal.
   | PRIM

# Function
# Accepts zero or more expressions, each as an individual argument.
FUNC
 -> WORD _ "(" _ (EXPR _):* _ ")"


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
AND -> %and		{% v => ({ ...node('primitive', 'logical'), value: "AND", token: v[0] }) %}

# Logical OR
OR -> %or		{% v => ({ ...node('primitive', 'logical'), value: "OR", token: v[0] }) %}


### Whitespace --------------------------------------------------------------------------------------

_  -> %space:?                {% v=> node('whitespace', 'optional') %}
__ -> %space:+                {% v=> node('whitespace', 'mandatory') %}
NL -> %newline                {% v=> node('whitespace', 'newline') %}
