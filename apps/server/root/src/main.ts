import * as express from 'express';
import * as socketIO from 'socket.io';

const app = express();

app.get('/api/register', (req, res) => {
  res.send({ message: 'Welcome to root!' });
});

export const startHttp = () => {
  const port = 41337;

  const server = app.listen(port, () => {
    console.log(`Listening at http://localhost:${port}/api`);
  });

  server.on('error', console.error);
};

const clients: socketIO.Socket[] = [];

export const startSockets = () => {
  const io = new socketIO.Server();

  io.on('connection', client => {
    console.clear();
    console.log('[root] Connected:', client.id);

    clients.push(client);

    client.on('register', () => {
      console.log(`[root] Registration requested: ${client.id}`);
      client.send({ event: 'onRegister', value: 'LOL' });
    });

    client.on('disconnect', () => {
      console.clear();
      console.log('[root] Disconnected:', client.id);

      const index = clients.findIndex(c => c.id === client.id);
      clients.splice(index, 1);

      console.log(
        '[root] Nodes:',
        clients.map(c => c.id)
      );
    });

    console.log(
      '[root] Nodes:',
      clients.map(c => c.id)
    );
  });

  io.listen(3000);
};

startHttp();
startSockets();
