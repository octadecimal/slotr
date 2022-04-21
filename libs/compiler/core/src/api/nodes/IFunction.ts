import { INode } from './INode';

export interface IFunction extends INode {
  type: string;
  args: INode[];
}
