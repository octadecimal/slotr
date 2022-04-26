import * as io from 'socket.io-client';
import invariant from 'ts-invariant';

export class RootSocket {
  private _socket: io.Socket | undefined;

  public connect = async () => {
    invariant(!this._socket, 'Cannot connect, socket already exists.');

    return new Promise(resolve => {
      this._socket = io.connect('http://localhost:3000', { transports: ['websocket'] });

      this._socket.on('connect', () => {
        console.log('[node] Root connected.');
        resolve(1);
      });

      this._socket.on('disconnect', () => {
        console.log('[node] Socket disconnected.');
      });
    });
  };
}

const connect = async () => {
  const root = new RootSocket();
  await root.connect();

  // const socket = io.connect('http://localhost:3000', { transports: ['websocket'] });

  // socket.on('connect', () => {
  //   console.log('[node] Socket connected.');

  //   socket.on('message', message => {
  //     switch (message.event) {
  //       case 'onRegister':
  //         console.log('[node] onRegister', message);
  //     }
  //   });

  //   socket.emit('register');
  // });

  // socket.on('disconnect', () => {
  //   console.log('[node] Socket disconnected.');
  // });

  // socket.connect();
};

connect();
