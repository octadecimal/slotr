import { ExpressionType } from '../types/ExpressionType';
import { TermType } from '../types/TermType';
import { IExpression } from './IExpression';
import { IPrimitive } from './IPrimitive';

export interface ITerm extends IExpression {
  type: TermType & ExpressionType;
  value: IPrimitive;
}
