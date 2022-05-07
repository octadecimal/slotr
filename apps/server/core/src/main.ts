console.clear();
import * as socketIO from 'socket.io';
import * as express from 'express';
import { Worker } from 'worker_threads';
import { URL as NodeURL } from 'url';
import { getDefaultCompilerOptions, ModuleKind, createCompilerHost, createProgram } from 'typescript';
import * as ts from 'typescript';
import { LogLevels, setLogLevel } from '@typegoose/typegoose';
import { ApolloServer } from 'apollo-server-express';
import { GraphQLSchema } from 'graphql';
import * as mongoose from 'mongoose';
import 'reflect-metadata';
import { buildSchema } from 'type-graphql';
import { createServer } from 'http';
import { PingResolver } from './app/resolvers/ping.resolver';
import * as entities from '@slotr/server/entities';

const io = new socketIO.Server();
let clientSocket: socketIO.Socket;

const compileStdLib = () => {
  console.log('[StdLib] Compiling...');
  const paths = ['libs/std/src/lib/rand.ts', 'libs/std/src/lib/min.ts'];
  const opts: ts.CompilerOptions = {
    ...getDefaultCompilerOptions(),
    module: ModuleKind.AMD,
    target: ts.ScriptTarget.ES2022,
    lib: ['es2017', 'dom'],
    outFile: 'std.js',
  };
  const host = createCompilerHost(opts);
  const program = createProgram(paths, opts, host);

  program.emit();
  console.log('[StdLib] Compiled.');
};

const startSocketServer = () => {
  console.log('[Socket]  Setup...');

  io.on('connection', client => {
    clientSocket = client;
    console.log('[Socket] Connected', client.id);
    client.send('lol', { sup: 'yo' });

    client.join('global');

    client.on('message', (message: string) => {
      console.log(client.id, 'PING', message);
      client.send('pong');
      io.to('global').emit('hello!');
    });

    startWorker();
  });
  io.listen(3000);

  console.log('[Socket]  OK.');

  return Promise.resolve();
};

const startWorker = () => {
  const worker = new Worker(new URL('./app/worker.ts', import.meta.url) as NodeURL, { workerData: 'hey' });

  worker.addListener('message', (e: { type: string; value: any }) => {
    console.log('[main] Message:', e);
    switch (e.type) {
      case 'done':
        console.log('[main] Worker complete.');
        worker.terminate();
        break;
      case 'progress':
        console.log('Progress:', e.value);
        clientSocket?.send(e);
        break;
    }
  });

  console.log('[main] Starting worker...');
  worker.postMessage('start');
};

const setupGraphQL = (): Promise<GraphQLSchema> => {
  console.log('[GraphQL] Setup...');

  const schema = buildSchema({
    resolvers: [PingResolver, entities.ProgramResolver],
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

  mongoose.connect(`mongodb://localhost:27017/`, {
    dbName: 'slotr',
  });

  console.log('[MongoDB] OK.');
};

const setupApollo = async (schema: GraphQLSchema) => {
  console.log('[Apollo]  Setup...');

  const server = new ApolloServer({
    schema,
  });

  const path = '/graphql';
  const app = express();
  const http = createServer(app);

  app.get('/api', (req, res) => {
    res.send({ message: 'Welcome to core!' });
  });

  await server.start();
  server.applyMiddleware({ app, path });

  http.listen('3333', () => {
    console.log('[Apollo]  OK.');
  });
};

const start = async () => {
  // compileStdLib();

  startSocketServer();

  await setupMongo();

  const schema = await setupGraphQL();
  await setupApollo(schema);
};

start();
