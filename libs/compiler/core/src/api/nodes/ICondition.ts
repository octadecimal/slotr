import { IConditional } from './IConditional';
import { IIdentifier } from './IIdentifier';
import { INode } from './INode';
import { NodeKind } from './NodeKind';

export interface ICondition extends INode {
  kind: NodeKind.CONDITION;
  identifier: IIdentifier;
  subconditions: IConditional[];
}
