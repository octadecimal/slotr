import grammar from './grammar';
import { Grammar, Parser } from 'nearley';
import { INode, IExpression, NodeKind, ExpressionType, TermType, AST } from '@slotr/compiler/api';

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

  describe('expression', () => {
    it('should parse with a single term', () => {
      parser.feed(`__TEST__ EXPR
      5
      `);

      // Generate AST
      const ast: AST = parser.results[0];
      expect(ast).toBeDefined();
      expect(ast).toHaveLength(1);

      // Get term
      const expression: IExpression = ast[0];
      console.log(JSON.stringify(expression, null, 2));
      expect(expression.kind).toBe(NodeKind.EXPRESSION);
      expect(expression.type).toBe(ExpressionType.TERM);

      // Left
      expect(expression.left).toBeDefined();
      expect(expression.left.kind).toBe(NodeKind.TERM);
      expect(expression.left.type).toBe(TermType.PRIMITIVE);
      expect(expression.left.value.kind).toBe(NodeKind.PRIMITIVE);
      expect(expression.left.value.value).toBe('5');
      expect(expression.left.value.token).toBeDefined();

      // Right
      expect(expression.right).toBeUndefined();
    });
  });
});
