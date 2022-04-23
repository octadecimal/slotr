import {
  AST,
  CompileBuffer,
  IExpression,
  IFunction,
  INode,
  IOperator,
  IPrimitive,
  ITerm,
  NodeKind,
  OperatorType,
  TermType,
} from '@slotr/compiler/core';
import invariant from 'ts-invariant';

export const compile = (ast: AST): CompileBuffer => {
  const buffer = new CompileBuffer();
  writeNode(ast, buffer);
  return buffer;
};

const writeNode = (node: INode | AST, buffer: CompileBuffer) => {
  if (Array.isArray(node)) {
    node.forEach(node => writeNode(node, buffer));
    return;
  }

  if (!node) {
    throw new Error('Undefined node.');
  }

  switch (node.kind) {
    case NodeKind.EXPRESSION:
      writeExpression(node as IExpression, buffer);
      break;
    case NodeKind.TERM:
      writeTerm(node as ITerm, buffer);
      break;
    case NodeKind.FUNCTION:
      writeFunction(node as IFunction, buffer);
      break;
    case NodeKind.PRIMITIVE:
      writePrimitive(node as IPrimitive, buffer);
      break;
    case NodeKind.OPERATOR:
      writeOperator(node as IOperator, buffer);
      break;
    default:
      invariant(false, `Unhandled node kind: ${node.kind}\n${JSON.stringify(node, null, 2)}`);
  }
};

const writeExpression = (node: IExpression, buffer: CompileBuffer) => {
  buffer.write('(');

  writeNode(node.left, buffer);

  if (node.op) {
    writeNode(node.op, buffer);
  }

  if (node.right) {
    writeNode(node.right, buffer);
  }

  buffer.write(')');
};

const writeTerm = (node: ITerm, buffer: CompileBuffer) => {
  switch (node.type) {
    case TermType.EXPRESSION:
      writeNode(node.left, buffer);
      break;
    case TermType.PRIMITIVE:
      writeNode(node.value, buffer);
      break;
    default:
      throw new Error(`Unhandled term.\n${JSON.stringify(node, null, 2)}`);
  }
};

const writeFunction = (node: IFunction, buffer: CompileBuffer) => {
  buffer.write(node.type);
  buffer.write('(');

  node.arguments.forEach(argument => {
    writeNode(argument, buffer);
    buffer.write(',');
  });

  buffer.write(')');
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
