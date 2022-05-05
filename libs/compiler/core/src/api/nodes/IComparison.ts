import { INode } from './INode';
import { NodeKind } from './NodeKind';

export interface IComparison extends INode {
  kind: NodeKind.COMPARISON;
  type: 'lt' | 'lte' | 'gt' | 'gte';
}
