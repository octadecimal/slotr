import { ExpressionType } from '../types/ExpressionType';
import { INode } from './INode';
import { ITerm } from './ITerm';

export interface IExpression extends INode {
  type: ExpressionType;
  left: ITerm;
  right: ITerm | undefined;
}
