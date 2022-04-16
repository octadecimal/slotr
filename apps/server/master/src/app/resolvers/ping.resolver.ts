import { Query, Resolver } from 'type-graphql';

@Resolver()
export class PingResolver {
  @Query(() => Number)
  public ping() {
    return Date.now();
  }
}
