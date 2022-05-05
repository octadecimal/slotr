import { IEvaluation } from './IEvaluation';
import { IStatement } from './IStatement';

export interface IStatementIf extends IStatement {
  evaluations: IEvaluation[];
}
