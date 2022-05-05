import { IComparison } from './IComparison';
import { IExpression } from './IExpression';
import { INode } from './INode';

export interface IConditional extends INode {
  type: IComparison;
  value: IExpression;
}
