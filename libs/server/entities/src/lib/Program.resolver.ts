import { nanoid } from 'nanoid';
import invariant from 'ts-invariant';
import { Arg, Args, ArgsType, Field, Mutation, Query, Resolver } from 'type-graphql';
import { Program, ProgramModel } from './Program.entity';

@ArgsType()
class GetProgramsArgs {
  @Field({ nullable: true })
  parent?: string;
}

@ArgsType()
class GetProgramArgs {
  @Field()
  _id: string;
}

@ArgsType()
class CreateProgramArgs {
  @Field()
  parent: string;
}

@ArgsType()
class DeleteProgramArgs {
  @Field()
  _id: string;
}

@ArgsType()
class UpdateProgramArgs {
  @Field()
  _id: string;

  @Field()
  slotr: string;
}

@ArgsType()
class RunProgramArgs {
  @Field()
  _id: string;

  @Field()
  runs: number;
}

/**
 * Resolves programs.
 */
@Resolver()
export class ProgramResolver {
  /**
   * Gets all programs.
   * @param args Args of GetProgramsArgs
   * @returns IDs of all found programs.
   */
  @Query(() => [Program])
  async getPrograms(@Args() args: GetProgramsArgs) {
    if (args.parent) {
      return await ProgramModel.find({ parent: args.parent });
    } else {
      return await ProgramModel.find({});
    }
  }

  /**
   * Gets a single program by id.
   * @param args Args of GetProgramArgs.
   * @returns The full body of the found program.
   */
  @Query(() => Program)
  async getProgram(@Args() args: GetProgramArgs) {
    const result = await ProgramModel.findById(args._id);
    return result;
  }

  /**
   * Creates a program.
   * @param args Args of CreateProgramArgs.
   * @returns The newly created program.
   */
  @Mutation(() => Program)
  async createProgram(@Args() args: CreateProgramArgs) {
    const program = await ProgramModel.create({
      _id: nanoid(16),
      parent: args.parent,
      slotr: '',
      js: '',
    });

    await program.save();
    return program;
  }

  /**
   * Updates a program.
   * @param args Args of UpdateProgramArgs.
   * @returns The program in its state after being updated.
   */
  @Mutation(() => Program)
  async updateProgram(@Args() args: UpdateProgramArgs) {
    const program = await ProgramModel.findById(args._id);
    invariant(program, `Cannot update program. Program not found: ${args._id}`);

    await program.update({ slotr: args.slotr });
    return await ProgramModel.findById(args._id);
  }

  /**
   * Deletes a program.
   * @param args Deletion args.
   * @returns True if the program was deleted successfully.
   */
  @Mutation(() => Boolean)
  async deleteProgram(@Args() args: DeleteProgramArgs) {
    return await ProgramModel.findByIdAndDelete(args._id);
  }

  @Mutation(() => Boolean)
  async runProgram(@Args() args: RunProgramArgs) {
    const program = await this.getProgram({ _id: args._id });
    invariant(program, `Cannot run program. Program not found: ${args._id}`);

    // Calculate job size
    const jobSize = Math.floor(args.runs / 250000);

    // Put jobs on queue
  }
}
