// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import grammar = require('../../../grammar.js');
import { readFileSync } from 'fs';
import { compile } from './compiler';

describe('compiler', () => {
  it('should work', () => {
    const data = readFileSync('test2.slotr');
    compile(data.toString(), grammar, true);
  });
});
