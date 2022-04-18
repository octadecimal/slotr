import { Parser } from 'nearley';
import GRAMMAR = require('../../../grammar.js');

describe('compiler', () => {
  const parse = (code: string) => {
    const parser = new Parser(GRAMMAR as any);
    parser.feed(code);
    return parser.results[0];
  };

  describe('expressions', () => {
    it('handle numeric primitive', () => {
      const ast = parse(`
      DEBUG:
        EXPR: 5
    `);
      expect(ast).toBeDefined();
    });

    it('handle numeric primitive parens', () => {
      const ast = parse(`
      DEBUG:
        EXPR: (5)
    `);
      expect(ast).toBeDefined();
    });
  });
});
