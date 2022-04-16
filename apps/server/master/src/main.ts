/* eslint-disable @typescript-eslint/ban-types */
import { LogLevels, setLogLevel } from '@typegoose/typegoose';
import { ApolloServer } from 'apollo-server-express';
import { GraphQLSchema } from 'graphql';
import * as mongoose from 'mongoose';
import 'reflect-metadata';
import { buildSchema } from 'type-graphql';
import { PingResolver } from './app/resolvers/ping.resolver';
import * as express from 'express';
import { createServer } from 'http';

const setupGraphQL = (): Promise<GraphQLSchema> => {
  console.log('[GraphQL] Setup...');

  const schema = buildSchema({
    resolvers: [PingResolver],
    emitSchemaFile: true,
    validate: false,
    dateScalarMode: 'isoDate',
  });

  console.log('[GraphQL] OK.');
  return schema;
};

const setupMongo = async () => {
  console.log('[MongoDB] Setup...');

  setLogLevel(LogLevels.DEBUG);
  // mongoose.set('useCreateIndex', true);

  mongoose.connect(`mongodb://localhost:27017/`, {
    dbName: 'slotr',
  });

  console.log('[MongoDB] OK.');
};

const setupApollo = async (schema: GraphQLSchema) => {
  console.log('[Apollo] Setup...');

  const server = new ApolloServer({
    schema,
  });

  const path = '/graphql';
  const app = express();
  const http = createServer(app);

  await server.start();
  server.applyMiddleware({ app, path });

  http.listen('3333', () => {
    console.log('[Apollo] OK.');
  });
};

const start = async () => {
  const schema = await setupGraphQL();
  await setupMongo();
  await setupApollo(schema);
};

void start();
