@{%
const moo = require('moo');
const lexer = moo.compile({
 number: /(?:\+|-?)[0-9]+(?:\.[0-9]+)?/,
 string:  /"(?:\\["\\]|[^\n"\\])*"/,
 store: 'store',
 keyword: ['do', 'if'],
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
 word: /\w+/,
 space: / +/,
 newline: { match: /\s+/, lineBreaks: true },
 tab: /[ \t]/,
 comment: /\/\/.*/,
})
%}

@lexer lexer

run
  -> array
   | numarray
  
### Arrays ------------------------------------------------------------------------------------------

# Empty Array
# Represents an empty array
array -> lbrack rbrack {% v=> ({kind: 'array', type: 'empty', items: [] }) %}

# Number Array
# An array of Numbers, surrounded in brackets. Can only contain numbers.
numarray -> lbrack numbers rbrack {% v=> ({ kind: 'array', type: 'number', items: v[1].items }) %}


### Sequences ---------------------------------------------------------------------------------------

# Numbers
# Represents a sequential series of numbers, separated by spaces. May only contains numbers.
numbers -> (number _):+ {% v=> ({ kind: 'sequence', type: 'number', items: v[0].map(d => d[0]) }) %}


### Primitives --------------------------------------------------------------------------------------

# Number
# Represents a single numeric integer or float
number -> %number {% v=> ({ kind: 'primitive', ...v[0] }) %}


### Syntax ------------------------------------------------------------------------------------------

lbrack -> _ %lbrack _
rbrack -> _ %rbrack _

### Whitespace --------------------------------------------------------------------------------------

# Optional Space
# 0 or more sequential spaces
_ -> %space:? {% v=> 'OPTSPACE' %}

# Mandatory Space
# 0 or more sequential spaces
__ -> %space:+ {% v=> 'OPTSPACE' %}