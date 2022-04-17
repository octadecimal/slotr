import grammar = require('../../../grammar.js');

import { format } from 'prettier';
import { Parser } from 'nearley';
import { readFileSync, writeFileSync } from 'fs';
import { compile } from '@slotr/dsl';

const run = async () => {
  const file = readFileSync('test2.slotr');
  const js = await compile(file.toString(), grammar, true);
  writeFileSync('out.js', format(js, { parser: 'babel' }));
};

run();
