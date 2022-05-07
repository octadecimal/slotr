import { AST } from '@slotr/compiler/core';
import { grammar } from '@slotr/compiler/source/nearley';
import { Grammar, Parser } from 'nearley';
import { useEffect, useState } from 'react';
import { compile } from '@slotr/compiler/target/js';

export const useGrammar = (source: string) => {
  const [error, setError] = useState<unknown>();
  const [ast, setAst] = useState<AST>();

  useEffect(() => {
    const parser = new Parser(grammar.default as unknown as Grammar);

    try {
      parser.feed(source.toString() + '\n');
      setError(null);
      setAst(parser.results[0]);
    } catch (err) {
      setError({ error: { message: (err as any).toString(), token: err } });
    }
  }, [source]);

  useEffect(() => {
    if (ast) {
      const js = compile(ast);
      console.log('[js]', js);
    }
  }, [ast]);

  return { ast, error };
};
