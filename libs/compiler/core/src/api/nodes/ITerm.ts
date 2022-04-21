import { TermType } from '../types/TermType';
import { INode } from './INode';
import { IPrimitive } from './IPrimitive';

export interface ITerm extends INode {
  type: TermType;
  value: IPrimitive;
}
