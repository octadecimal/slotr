// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
// import grammar = require('../../../grammar.js');
import invariant from 'ts-invariant';
import { Grammar, Parser } from 'nearley';
import { format } from 'prettier';

export interface IBuffer {
  data: string;
}

export interface IModel extends INode {
  store: IAssignable;
  lifecycle: ILifecycle;
}

export interface ILifecycle extends INode {
  actions: IAction[];
}

export interface IAction extends INode {
  name: INode;
  statements: IActionStatement[];
}

export interface IActionStatement extends IExpression {
  type: 'do' | 'if' | 'params';
  statements?: IExpression[];
}

export interface IExpression extends INode {
  left: IExpression | IPrimitive;
  right: IExpression | IPrimitive;
}

export interface IAssignable extends INode, IExpression {
  assignments: INode[];
}

export interface IPrimitive extends INode {
  kind: 'primitive';
  type: 'number' | 'array' | 'func' | 'ref';
}

export interface INode {
  kind: 'model' | 'primitive' | 'operator' | 'expr' | 'newline' | 'store';
  value: any;
}

export const compile = (
  raw: string,
  grammar: Grammar,
  pretty = false,
  debug = false
) => {
  console.time('compile');

  if (debug) {
    console.log('[RAW]');
    console.log(raw);
    console.log('[/RAW]');
  }

  // Generate AST
  const parser = new Parser(grammar as any);

  // Parse AST
  parser.feed(raw + '\n');
  const ast = parser.results[0];
  if (debug) {
    console.log('[AST]');
    console.log(JSON.stringify(ast, null, 2));
    console.log('[/AST]');
  }

  // Create buffer
  const buffer: IBuffer = { data: '' };

  // Build nodes
  buildNode(ast, buffer);
  if (debug) {
    console.log('[COMPILE]');
    console.log(buffer);
    console.log('[/COMPILE]');
  }

  if (pretty) {
    buffer.data = format(buffer.data, { parser: 'babel' });
  }

  console.timeEnd('compile');

  // Return raw buffer data
  return buffer.data;
};

export const compile2 = (ast: INode[]) => {
  // Create buffer
  const buffer: IBuffer = { data: '' };

  // Build nodes
  buildNode(ast, buffer);

  // Return raw buffer data
  return buffer.data;
};

export const buildNode = (node: INode | INode[], buffer: IBuffer) => {
  // Recurse if multiple nodes
  if (Array.isArray(node)) {
    node.forEach((node) => buildNode(node, buffer));
    return;
  }

  // Validate node has kind
  // invariant(
  // node?.kind,
  // `Cannot build node. Node kind not set:\n>${JSON.stringify(node)}<`
  // );
  if (!node?.kind)
    throw new Error(
      `Cannot build node. Node kind not set:\n>${JSON.stringify(node)}<`
    );

  // Handle node by kind
  switch (node.kind) {
    case 'model':
      buildModel(node as IModel, buffer);
      break;
    case 'expr':
      buildExpression(node as IExpression, buffer);
      break;
    case 'operator':
      buildOperator(node as INode, buffer);
      break;
    case 'primitive':
      buildPrimitive(node as IPrimitive, buffer);
      break;
    case 'store':
      buildStore(node as IAssignable, buffer);
      break;
    case 'newline':
      buffer.data += '\n';
      break;
    default:
      throw `Failed to build node. Unhandled node kind:\n ${JSON.stringify(
        node.kind ?? node
      )}`;
  }
};

export const buildModel = (node: IModel, buffer: IBuffer) => {
  buildStore(node.store, buffer);
  buildLifecycle(node.lifecycle, buffer);
};

export const buildStore = (node: IAssignable, buffer: IBuffer) => {
  buffer.data += 'const store = {};\n';

  node.assignments.forEach((a) => buildAssignment(a as IAssignable, buffer));
};

export const buildLifecycle = (node: ILifecycle, buffer: IBuffer) => {
  buffer.data += '\nfunction lifecycle() {\n';

  node.actions.forEach((action) => buildAction(action, buffer));

  buffer.data += '}\n';
};

export const buildAction = (node: IAction, buffer: IBuffer) => {
  buffer.data += `// ${node.name.value}\n`;

  const doStatement = node.statements.find((s) => s.type === 'do');
  if (doStatement) {
    buffer.data += `${doStatement.right.value}(`;

    const paramsStatement = node.statements.find((s) => s.type === 'params');
    if (paramsStatement) {
      buffer.data += '{';

      if (paramsStatement.statements) {
        for (const param of paramsStatement.statements) {
          buffer.data += param.left.value;
          buffer.data += ':';
          buildPrimitive(param.right as IPrimitive, buffer);
          buffer.data += ',';
        }
      }

      buffer.data += '}';
    }

    buffer.data += `, store)\n`;
  }
};

export const buildAssignment = (node: IAssignable, buffer: IBuffer) => {
  buffer.data += `store['${node.left.value}'] = `;
  buildNode(node.right, buffer);
  buffer.data += ';\n';
};

export const buildExpression = (node: IExpression, buffer: IBuffer) => {
  if (node.right) buffer.data += '(';

  if (node.left) {
    buildNode(node.left, buffer);
  }

  if (node.right) {
    buildNode(node.right, buffer);
  }

  if (node.right) buffer.data += ')';

  return buffer;
};

export const buildOperator = (node: INode, buffer: IBuffer) => {
  switch (node.value) {
    case 'plus':
      buffer.data += '+';
      break;
    case 'minus':
      buffer.data += '-';
      break;
    case 'multiply':
      buffer.data += '*';
      break;
    case 'divide':
      buffer.data += '/';
      break;
    default:
      throw `Failed to build operator:\n${node}`;
  }
};

export const buildPrimitive = (node: IPrimitive, buffer: IBuffer) => {
  switch (node.type) {
    case 'number':
      buffer.data += node.value;
      break;
    case 'ref':
      buffer.data += `store['${node.value.replace('$', '')}']`;
      break;
    default:
      throw `Failed to build primitive:\n${JSON.stringify(node)}`;
  }
};
