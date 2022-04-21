import grammar from './grammar';
import { Grammar, Parser } from 'nearley';
import { INode, IExpression, NodeKind } from '@slotr/compiler/api';

describe('nearley grammar', () => {
  let parser: Parser;

  beforeEach(() => {
    parser = new Parser(grammar as unknown as Grammar);
  });

  it('should have grammar', () => {
    expect(grammar).toBeDefined();
  });

  it('should parse grammar', () => {
    expect(parser).toBeDefined();
  });

  describe('terms', () => {
    it('should parse basic term', () => {
      parser.feed(`__TEST__ EXPR
      5
      `);

      const ast = parser.results[0];
      expect(ast).toBeDefined();
      expect(ast).toHaveLength(1);

      const term: IExpression = ast[0];
      console.log(term);
      expect(term.kind).toBe(NodeKind.EXPRESSION);
    });
  });
});
