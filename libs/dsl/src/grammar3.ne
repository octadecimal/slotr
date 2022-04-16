@{%
const moo = require('moo');
const lexer = moo.compile({
 number: /(?:\-?)[0-9]+(?:\.[0-9]+)?/,
 string:  /"(?:\\["\\]|[^\n"\\])*"/,
 store: 'store',
 keyword: ['do', 'if', 'source'],
 stdlib: ['rand'],
 assign: ':',
 lparen: '(',
 rparen: ')',
 lbrack: '[',
 rbrack: ']',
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
  -> exprs {% id %}


### Expressions -------------------------------------------------------------------------------------

exprs 
  -> expr {% v => v[0] %}
   | exprs _ expr {% v=> v.filter(d => d !== "MANSPACE") %}

expr 
  -> number 
   | ref
   | func
   | array
   | math

math_token
  -> number
   | ref

math
  -> _ op _ math_token _


### Primitives --------------------------------------------------------------------------------------

# Number
# Represents a single numeric integer or float
number -> %number {% v=> ({ kind: 'primitive', ...v[0] }) %}
 
# Reference
# Represents a reference pointing to a value in the store
ref -> %ref {% v => ({ kind: 'primitive', ...v[0] }) %}

# Array
# Represents a series of zero or more expressions surrounded in brackets
array
  -> lbrack _ rbrack {% v=> ({ kind: 'primitive', type: 'array', items: [] }) %}
   | lbrack _ expr_list _ rbrack {% v=> ({ kind: 'primitive', type: 'array', items: v[2] }) %}

# Function
# Represents a function call that accepts zero or more arguments
func
  -> %word _ lparen  _ rparen {% v => ({ kind: 'primitive', type: 'function', identifier: v[0], args: [] }) %}
   | %word _ lparen _ exprs _ rparen {% v => ({ kind: 'primitive', type: 'function',identifier: v[0], args: v[4] }) %}


### Operators ---------------------------------------------------------------------------------------

op
 -> _ %plus _
  | _ %minus _


### Syntax ------------------------------------------------------------------------------------------

lbrack -> _ %lbrack _
rbrack -> _ %rbrack _
lparen -> _ %lparen _
rparen -> _ %rparen _

### Whitespace --------------------------------------------------------------------------------------

# Optional Space
# 0 or more sequential spaces
_ -> %space:? {% v=> 'OPTSPACE' %}

# Mandatory Space
# 0 or more sequential spaces
__ -> %space:+ {% v=> 'MANSPACE' %}