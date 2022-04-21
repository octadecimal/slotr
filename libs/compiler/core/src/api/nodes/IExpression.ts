import { ExpressionType } from '../types/ExpressionType';
import { INode } from './INode';
import { IOperator } from './IOperator';
import { ITerm } from './ITerm';

export interface IExpression extends INode {
  type: ExpressionType;
  left: ITerm;
  op: IOperator | undefined;
  right: ITerm | undefined;
}
