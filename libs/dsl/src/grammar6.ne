main -> _ EXPR _ 



### Expressions -----------------------------------------------------------------------------------


# Expression.
# An expression is a collection of one or more terms that can ultimately be expressed and reduced to a single numeric value.
EXPR
  -> EXPR _ "+" _ TERM
   | TERM


# Expression term.
# A term is an individual component of a parent expression.
TERM
   # Another expression surrounded in parenthesis.
  -> "(" _ EXPR _ ")"
  
   # An empty set of parenthesis.
   | "(" _ ")"
   
   # A primitive literal.
   | N



### Literals --------------------------------------------------------------------------------------

# number -> %number	{% v => ({ kind: 'primitive', type: 'number', value: v[0].value, token: v[0] }) %}


N -> float

float 
  -> int "." int   
	 | int            

int -> [0-9]:+    

_ -> [\s]:*