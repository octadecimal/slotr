import {
  AST,
  CompileBuffer,
  IExpression,
  INode,
  IOperator,
  IPrimitive,
  ITerm,
  NodeKind,
  OperatorType,
} from '@slotr/compiler/core';
import invariant from 'ts-invariant';

export const compile = (ast: AST): CompileBuffer => {
  console.log('---- compile ----');
  console.log(ast);
  const buffer = new CompileBuffer();
  writeNode(ast, buffer);
  return buffer;
};

const writeNode = (node: INode | AST, buffer: CompileBuffer) => {
  console.log('---- node ----');
  console.log(node);

  if (Array.isArray(node)) {
    node.forEach(node => writeNode(node, buffer));
    return;
  }

  invariant(node, `Unhandled node: ${node}`);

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
    case NodeKind.OPERATOR:
      writeOperator(node as IOperator, buffer);
      break;
    default:
      invariant(false, `Unhandled node kind:\n${JSON.stringify(node, null, 2)}`);
  }
};

const writeExpression = (node: IExpression, buffer: CompileBuffer) => {
  buffer.write('(');

  writeNode(node.left, buffer);

  if (node.op && node.right) {
    writeNode(node.op, buffer);
    writeNode(node.right, buffer);
  }

  buffer.write(')');
};

const writeTerm = (node: ITerm, buffer: CompileBuffer) => {
  writeNode(node.value, buffer);
};

const writeOperator = (node: IOperator, buffer: CompileBuffer) => {
  switch (node.type) {
    case OperatorType.ADD:
      buffer.write('+');
      break;
    case OperatorType.SUBTRACT:
      buffer.write('-');
      break;
    case OperatorType.MULTIPLY:
      buffer.write('*');
      break;
    case OperatorType.DIVIDE:
      buffer.write('/');
      break;
    default:
      throw new Error(`Unhandled operator "${node?.type}":\n${JSON.stringify(node, null, 2)}`);
  }
};

const writePrimitive = (node: IPrimitive, buffer: CompileBuffer) => {
  buffer.write(node.value);
};
