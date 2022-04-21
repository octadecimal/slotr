import { NodeKind } from './NodeKind';

export interface INode {
  kind: NodeKind;
  type: unknown;
  value: unknown;
}
