import { ArgsType, Field } from 'type-graphql';

@ArgsType()
export class GetProgramsArgs {
  @Field({ nullable: true })
  parent?: string;
}
