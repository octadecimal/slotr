import { nanoid } from 'nanoid';
import { Mutation, Query, Resolver } from 'type-graphql';
import { Entity } from '../entities/Entity';
import { Model, ModelEntity } from '../entities/Model';

@Resolver()
export class PingResolver {
  @Query(() => Number)
  public ping() {
    return Date.now();
  }

  @Mutation(() => Model)
  public createEntity() {
    const model = new ModelEntity();
    model._id = nanoid(8);
    model.name = 'Test Model!';
    console.log('[model]', model);
    model.save();
    return model;
  }
}
