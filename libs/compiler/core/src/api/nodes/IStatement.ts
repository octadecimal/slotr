import { StatementType } from '../types/StatementType';
import { INode } from './INode';
import { NodeKind } from './NodeKind';

export interface IStatement extends INode {
  kind: NodeKind.STATEMENT;
  type: StatementType;
  // value: INode;
}
