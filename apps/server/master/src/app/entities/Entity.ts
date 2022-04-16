import { IEntity } from '@slotr/api';
import { Prop } from '@typegoose/typegoose';
import { Field, ID, ObjectType } from 'type-graphql';

@ObjectType()
export class Entity implements IEntity {
  @Prop()
  @Field(() => ID)
  _id: string;
}
