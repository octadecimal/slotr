import { IAssignment } from './IAssignment';
import { INode } from './INode';
import { NodeKind } from './NodeKind';

export interface IStore extends INode {
  kind: NodeKind.STORE;
  type: 'store';
  assignments: IAssignment[];
}
