@{%
  const moo = require('moo');
  const lexer = moo.compile([object Object])
%}

@lexer lexer

process 
      -> number
    
# Number
# Represents a single numeric integer or float
number -> %number {% v=> ({ kind: 'primitive', ...v[0] }) %}

