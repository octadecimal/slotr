import { PrimitiveType } from '../types/PrimitiveType';
import { INode } from './INode';

export interface IPrimitive extends INode {
  type: PrimitiveType;
  value: string;
  token: {
    type: string;
    value: string;
    text: string;
    offset: number;
    lineBreaks: number;
    line: number;
    col: number;
  };
}
