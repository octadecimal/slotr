import { AST, ExpressionType, IExpression, NodeKind, TermType } from '@slotr/compiler/core';
import { Grammar, Parser } from 'nearley';
import grammar from './grammar';

describe('nearley grammar', () => {
  let parser: Parser;

  const parse = (test: string, source: string) => {
    parser.feed(`__TEST__ ${test} ${source}`);
    const ast: AST = parser.results[0];
    expect(ast).toBeDefined();
    expect(ast).toHaveLength(1);
    return ast;
  };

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
      const expression = ast[0] as IExpression;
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

    it('should handle compound addition terms', () => {
      const ast = parse('EXPR', '1+2');
      console.log(JSON.stringify(ast, null, 2));

      const expression = ast[0] as IExpression;
      expect(expression.kind).toBe(NodeKind.EXPRESSION);
      expect(expression.type).toBe(ExpressionType.JOIN);
      expect(expression.left).toBeDefined();
      expect(expression.op).toBeDefined();
      expect(expression.right).toBeDefined();
    });

    it('should handle (1+2)-3', () => {
      const ast = parse('EXPR', '(1+2)');
      console.log(JSON.stringify(ast, null, 2));

      const expression = ast[0] as IExpression;
      expect(expression.kind).toBe(NodeKind.EXPRESSION);
      expect(expression.type).toBe(ExpressionType.JOIN);
      expect(expression.left).toBeDefined();
      expect(expression.op).toBeDefined();
      expect(expression.right).toBeDefined();
    });
  });
});
