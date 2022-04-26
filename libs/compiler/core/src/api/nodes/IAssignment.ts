import { IExpression } from './IExpression';
import { INode } from './INode';
import { IPrimitive } from './IPrimitive';
import { NodeKind } from './NodeKind';

export interface IAssignment extends INode {
  kind: NodeKind.ASSIGNMENT;
  type: IPrimitive;
  value: IExpression;
}
