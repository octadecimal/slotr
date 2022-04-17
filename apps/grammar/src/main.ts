import grammar = require('../../../grammar.js');

import { format } from 'prettier';
import { Parser } from 'nearley';
import { readFileSync, writeFileSync } from 'fs';
import { compile } from '@slotr/dsl';

const file = readFileSync('test2.slotr');
const js = compile(file.toString(), grammar, true);
writeFileSync('out.js', format(js, { parser: 'babel' }));
