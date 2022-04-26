console.clear();
import * as socketIO from 'socket.io';
import * as express from 'express';
import { Worker } from 'worker_threads';
import { URL as NodeURL } from 'url';

const app = express();

app.get('/api', (req, res) => {
  res.send({ message: 'Welcome to core!' });
});

const port = process.env.port || 3333;
const server = app.listen(port, () => {
  console.log(`Listening at http://localhost:${port}/api`);
});
server.on('error', console.error);

const io = new socketIO.Server();

let c: socketIO.Socket;

const startSocketServer = () => {
  console.log('Starting socket server...');

  io.on('connection', client => {
    c = client;
    console.log('Connected', client.id);
    client.send('lol', { sup: 'yo' });

    io.emit('WOW CONNECTION');

    client.join('global');

    client.on('message', (message: string) => {
      console.log(client.id, 'PING', message);
      client.send('pong');
      io.to('global').emit('hello!');
    });

    startWorker();
  });
  io.listen(3000);

  console.log('Started.');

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
        c?.send(e);
        break;
    }
  });

  console.log('[main] Starting worker...');
  worker.postMessage('start');
};

startSocketServer();
