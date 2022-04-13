import invariant from 'ts-invariant';

export const compile = (ast: any[]) => {
  let buffer: string = '';

  // Write store
  const store = ast.find((node) => node.type === 'store');
  invariant(store, "Failed to compile. Node 'store' not found.");
  buffer += writeStore(store);

  buffer += `\nconsole.log(store)`;

  return buffer;
};

const writeStore = (node: any) => {
  let output = 'const store = {}\n';

  for (const statement of node.statements) {
    output += `store['${statement.left.value}'] = ${statement.right.value}\n`;
  }

  return output;
};
