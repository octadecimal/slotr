import { getModelForClass, ModelOptions, Prop } from '@typegoose/typegoose';
import { Field, ObjectType } from 'type-graphql';

@ModelOptions({})
@ObjectType()
export class Program {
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
