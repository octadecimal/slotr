import { INode } from './INode';
import { IPrimitive } from './IPrimitive';
import { IStatement } from './IStatement';
import { NodeKind } from './NodeKind';

export interface IAction extends INode {
  kind: NodeKind.ACTION;
  type: IPrimitive;
  statements: IStatement[];
}
