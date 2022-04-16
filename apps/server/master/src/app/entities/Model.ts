import { getModelForClass, Prop } from '@typegoose/typegoose';
import { Field, ObjectType } from 'type-graphql';
import { Entity } from './Entity';

@ObjectType()
export class Model extends Entity {
  @Prop()
  @Field()
  name: string;
}

export const ModelEntity = getModelForClass(Model);
