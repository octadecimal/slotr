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
  -> store lifecycle
 
 lifecycle
  -> "lifecycle" _ %assign _ NL actions   {% v => ({ ...v[0], type: 'lifecycle', actions: v[5] }) %}
  
 actions
  -> action:* {% v => v[0] %}
 
 action
   -> word _ %assign _ NL action_params   {% v => ({ ...v[0], params: v[5] }) %}
 
 action_params
  -> (action_ops):* {% v => v[0].map(v => v[0][0]) %}
 
 action_ops
   -> action_op statements 
   -> action_ops action_op
 
 action_op
  -> "do" _ %assign _ %word _ NL 		    	{% v => ({ ...v[0], statements: v[5] }) %} 
   | %keyword _ %assign _ NL statements 	{% v => ({ ...v[0], statements: v[5] }) %} 

store
  -> %store _ %assign _ NL statements 		{% v => ({ ...v[0], type: 'store', statements: v[5] }) %}

statements
 -> statement:*       	
    {% v => v[0] %}

statement
 -> _ primitive _ NL    
      {% v => v[1] %}
  | assignment _ NL     
      {% v => v[0] %}

exprs
 -> expr
  | exprs _ expr _

expr
 -> _ op:? _ %number
  | _ number _ op _ number _
  | _ op _ %lparen _ number _ op _ number _ %rparen _

op
 -> %plus
  | %minus

assignment
 -> _ word _ %assign _ primitive  {% v=> ( { type: 'assign', left: v[1], right: v[5] } ) %}

expressions
 -> expression _ union _
  | expressions expression _

expression
 -> _ modifier _ primitive _
  | _ %lparen _ modifier _ primitive _ %rparen _

union
 -> %and
  | %or

primitive
 -> number        {% id %}
  | word          {% id %}
  | %string       {% id %}

modifier
 -> %not
  | %lt
  | %lte
  | %gt
  | %gte

lte
 -> %lte          {% id %}

word
 -> %word         {% id %}
 
number
 -> %number       {% id %}

_
 -> %space:?      {% v=> 'OPTSPACE' %}

__
 -> %space:+      {% v => 'MANSPACE' %}

NL
 -> %newline


# STDLIB

fun_number_number
	-> _ %lparen _ number _ number _ %rparen

std_rand
	-> "rand" fun_number_number