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

  // Handle node by kind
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
      throw `Failed to build node. Unhandled node kind:\n ${JSON.stringify(
        node
      )}`;
  }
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
  console.log('[primitive]', node);

  switch (node.type) {
    case 'number':
      buffer.data += node.value;
      break;
    default:
      throw `Failed to build primitive:\n${JSON.stringify(node)}`;
  }
};
