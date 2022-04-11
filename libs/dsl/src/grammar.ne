@{%
const moo = require('moo');
const lexer = moo.compile({
	number: /(?:\+|-?)[0-9]+(?:\.[0-9]+)?/,
	assign: ':',
	'true': 'true',
	'false': 'false',
	'null': 'null',
	word: /\w+/,
	space: / +/,
	newline: { match: /\s+/, lineBreaks: true },
	comment: /\/\/.*/,
})
%}

@lexer lexer

process
	-> main				{% id %}

main
	-> store:? lifecycle:?

store
	-> "store" _ %assign _ %newline statements

lifecycle
	-> "lifecycle" _ %assign _ %newline statements

statements
	-> statement 
	 | statements _ statements

statement
	-> assignment

assignment
	-> %word _ %assign _ value %newline

value 
	-> number 			{% id %}
	 | boolean 			{% id %}
	 | nil          {% id %}
	 | %comment			{% v => v[0].type %}

word
	-> %word			  {% id %}

number 
	-> %number 			{% v => +v[0].value %}

boolean
	-> %true  			{% v => true %}
	 | %false 			{% v => false %}

nil
	-> %null			  {% v => null %}

_
	-> %space			  {% v=> void 0 %}
	 | null				  {% v=> void 0 %}

__
	-> %space			  {% v=> ' ' %}
	


# +{expr}   	// + converts to number
# {char}?		// ? makes optional (regex)
# (?: ... )		// capture group
# (?:\+|-?)		// optional "+" or "-"
# \.[0-9]+		// one or more decimals