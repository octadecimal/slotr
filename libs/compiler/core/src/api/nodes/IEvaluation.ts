import { INode } from "./INode";
import { NodeKind } from "./NodeKind";

export interface IEvaluation extends INode {
  type: NodeKind.EVALUATION
}