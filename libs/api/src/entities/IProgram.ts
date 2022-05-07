import { IEntity } from './IEntity';

export interface IProgram extends IEntity {
  parent: string;
  slotr: string;
  js: string;
}
