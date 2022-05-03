import { IAction } from './IAction';
import { INode } from './INode';

export interface ILifecycle extends INode {
  actions: IAction[];
}
