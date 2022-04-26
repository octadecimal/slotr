import { ILifecycle } from './ILifecycle';
import { INode } from './INode';
import { IStore } from './IStore';

export interface IProgram extends INode {
  store?: IStore;
  lifecycle?: ILifecycle;
}
