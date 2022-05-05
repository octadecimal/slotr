import { IExpression } from './IExpression';
import { INode } from './INode';
import { NodeKind } from './NodeKind';

export interface IArray extends INode {
  kind: NodeKind.ARRAY;
  members: IExpression[];
}
