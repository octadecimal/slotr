import { IAssignment } from './IAssignment';
import { IStatement } from './IStatement';

export interface IStatementIf extends IStatement {
  value: IAssignment[];
}
