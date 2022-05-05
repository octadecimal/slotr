import { ICondition } from './ICondition';
import { IIdentifier } from './IIdentifier';
import { INode } from './INode';
import { NodeKind } from './NodeKind';

export interface IEvaluation extends INode {
  kind: NodeKind.EVALUATION;
  type: NodeKind.CONDITION;
  identifier: IIdentifier;
  condition: ICondition;
}
