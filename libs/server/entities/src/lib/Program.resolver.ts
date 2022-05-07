import { nanoid } from 'nanoid';
import invariant from 'ts-invariant';
import { Args, ArgsType, Field, Mutation, Query, Resolver } from 'type-graphql';
import { Program, ProgramModel } from './Program.entity';

@ArgsType()
export class GetProgramsArgs {
  @Field({ nullable: true })
  parent?: string;
}

@ArgsType()
export class GetProgramArgs {
  @Field()
  _id: string;
}

@ArgsType()
export class CreateProgramArgs {
  @Field()
  parent: string;
}

@ArgsType()
export class UpdateProgramArgs {
  @Field()
  _id: string;

  @Field()
  slotr: string;
}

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

  @Query(() => Program)
  async getProgram(@Args() args: GetProgramArgs) {
    const result = await ProgramModel.findById(args._id);
    console.log('_id', args._id);
    console.log('result', result);
    return result;
  }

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

  @Mutation(() => Program)
  async updateProgram(@Args() args: UpdateProgramArgs) {
    const program = await ProgramModel.findById(args._id);
    invariant(program, `Cannot update program. Program not found: ${args._id}`);

    await program.update({ slotr: args.slotr });
    return await ProgramModel.findById(args._id);
  }
}
