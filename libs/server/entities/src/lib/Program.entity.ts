import { getModelForClass, ModelOptions, Prop } from '@typegoose/typegoose';
import { Field, ObjectType } from 'type-graphql';
import { IProgram } from '@slotr/api';

@ModelOptions({})
@ObjectType()
export class Program implements IProgram {
  @Prop()
  @Field()
  _id: string;

  @Prop()
  @Field()
  parent: string;

  @Prop()
  @Field()
  slotr: string;

  @Prop()
  @Field()
  js: string;
}

export const ProgramModel = getModelForClass(Program);
