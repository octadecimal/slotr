import invariant from 'ts-invariant';

export interface IBuffer {
  data: string;
}

export interface IExpression extends INode {
  left: IExpression | IPrimitive;
  right: IExpression | IPrimitive;
}

export interface IPrimitive extends INode {
  kind: 'primitive';
  type: 'number' | 'array' | 'func' | 'ref';
}

export interface INode {
  kind: 'primitive' | 'operator' | 'expr' | 'newline';
  value: any;
}

export const compile = (ast: INode[]) => {
  // Create buffer
  const buffer: IBuffer = { data: '' };

  // Build nodes
  buildNodes(ast, buffer);

  // Return raw buffer data
  return buffer.data;
};

export const buildNodes = (nodes: INode[], buffer: IBuffer) => {
  console.log('[nodes]', nodes);
  nodes.forEach((node) => buildNode(node, buffer));
};

export const buildNode = (node: INode, buffer: IBuffer) => {
  console.log('[node]', node);

  if (Array.isArray(node)) {
    buildNodes(node, buffer);
    return;
  }

  switch (node.kind) {
    case 'expr':
      buildExpression(node as IExpression, buffer);
      break;
    case 'operator':
      buildOperator(node as INode, buffer);
      break;
    case 'primitive':
      buildPrimitive(node as IPrimitive, buffer);
      break;
    case 'newline':
      buffer.data += '\n';
      break;
    default:
      throw `Failed to build node:\n ${JSON.stringify(node)}`;
  }
};

export const buildExpression = (node: IExpression, buffer: IBuffer) => {
  console.log('[expr]', node);

  buffer.data += '(';

  // Handle expression right-side
  if (node.left) {
    if (Array.isArray(node.left)) {
      buildNodes(node.left, buffer);
    } else {
      buildNode(node.left, buffer);
    }
  }

  // Handle expression right-side
  if (node.right) {
    if (Array.isArray(node.right)) {
      buildNodes(node.right, buffer);
    } else {
      buildNode(node.right, buffer);
    }
  }

  buffer.data += ')';

  // console.log('[expr]', buffer);
  return buffer;
};

export const buildOperator = (node: INode, buffer: IBuffer) => {
  console.log('[operator]', node);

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

  // console.log('[operator]', node.value, buffer);
};

export const buildPrimitive = (node: IPrimitive, buffer: IBuffer) => {
  console.log('[primitive]', node);

  switch (node.type) {
    case 'number':
      buffer.data += node.value;
      break;
    default:
      throw `Failed to build primitive:\n${node}`;
  }

  // console.log('[primitive]', node.value, buffer);
};
