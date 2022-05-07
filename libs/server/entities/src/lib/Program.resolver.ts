import { nanoid } from 'nanoid';
import { Args, Mutation, Query, Resolver } from 'type-graphql';
import { GetProgramsArgs } from './Program.args';
import { Program, ProgramModel } from './Program.entity';

@Resolver()
export class ProgramResolver {
  @Query(() => [Program])
  async getPrograms(@Args() args: GetProgramsArgs) {
    if (args.parent) {
      return await ProgramModel.find({ parent: args.parent });
    } else {
      return await ProgramModel.find({});
    }
  }

  @Mutation(() => Program)
  async createProgram() {
    const program = await ProgramModel.create({
      _id: nanoid(),
      parent: '/',
      slotr: '',
      js: '',
    });

    await program.save();
    return program;
  }
}
