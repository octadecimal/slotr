import { AST, IExpression, INode, IPrimitive, ITerm, NodeKind } from '@slotr/compiler/api';
import { CompileBuffer } from '@slotr/compiler/core';
import invariant from 'ts-invariant';

export const compile = (ast: AST): CompileBuffer => {
  const buffer = new CompileBuffer();
  writeNode(ast.nodes, buffer);
  return buffer;
};

const writeNode = (node: INode | INode[], buffer: CompileBuffer) => {
  if (Array.isArray(node)) {
    node.forEach(node => writeNode(node, buffer));
    return;
  }

  switch (node.kind) {
    case NodeKind.EXPRESSION:
      writeExpression(node as IExpression, buffer);
      break;

    case NodeKind.TERM:
      writeTerm(node as ITerm, buffer);
      break;

    case NodeKind.PRIMITIVE:
      writePrimitive(node as IPrimitive, buffer);
      break;

    default:
      invariant(!node.kind, `Unhandled node: ${node}`);
      invariant(false, `Unhandled node kind: ${node.kind}`);
  }
};

const writeExpression = (node: IExpression, buffer: CompileBuffer) => {
  writeNode(node.left, buffer);

  if (node.right) {
    writeNode(node.right, buffer);
  }
};

const writeTerm = (node: ITerm, buffer: CompileBuffer) => {
  writeNode(node.value, buffer);
};

const writePrimitive = (node: IPrimitive, buffer: CompileBuffer) => {
  buffer.write(node.value);
};
