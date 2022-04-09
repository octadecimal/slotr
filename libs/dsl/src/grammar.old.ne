# Lexer 
@{%
  const moo = require("moo");
  const lexer = moo.compile({
    ws: /[ \t]+/,
    number: /[0-9]+/,
    word: /[a-z]+/,
    assign: '=',
    set: 'set',
  })
%}
@lexer lexer

# Identifier

# Statements
statements
  -> statement
   | statements %NL statement

# Statement
statement
  -> var_assign   {% id %}
   | fun_call     {% id %}

# Expression 
expr
   -> %word       {% id %}
    | %number     {% id %} 
    | %identifier {% id %} 

# Assignment
assign
   -> %set _ ":" _ expr {% 
        data => ({
          type: "assign",
          value: data[4]
        }) 
   %}

# Function Call
fun_call
   -> %identifier _ "(" _ (arg_list _):? ")" {%
        data => ({
          type: 'fun_call',
          fun_name: data[0],
          fun_args: data[4] ? data[4][0] : []
        })
   %}

# Argument List
arg_list
   -> expr {%
        data => [data[0]]
   %}
   |  arg_list __ expr {%
        data => [...data[0], expr] 
   %}

# Optional Whitespace 
_ 
   -> %WS:*

# Mandatory Whitespace
__ 
   -> %WS:+


# _                   -- optional whitespace (convention)
# __                  -- mandatory whitespace (convention)
# :*                  -- 0 or more
# :+                  -- 1 or more
# :?                  -- optional (wrap in parens)
# (data) => data[0]   -- avoids needing arrays 
# {% id %}            -- shorthand for (data) => data[0]

# IDEAS:
# - Allow for "visual nodes" to be dragged into params