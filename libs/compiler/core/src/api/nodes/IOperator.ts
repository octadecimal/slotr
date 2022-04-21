import { OperatorType } from '../types/OperatorType';
import { INode } from './INode';

export interface IOperator extends INode {
  type: OperatorType;
  value: string;
}
