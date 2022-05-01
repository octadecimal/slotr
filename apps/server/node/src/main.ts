import * as io from 'socket.io-client';
import invariant from 'ts-invariant';

export class RootSocket {
  private _socket: io.Socket | undefined;

  public connect = async () => {
    return new Promise(resolve => {
      invariant(!this._socket, 'Cannot connect, socket already exists.');
      this._socket = io.connect('http://localhost:3000', { transports: ['websocket'] });

      this._socket.on('connect', () => {
        console.log('[node] Root connected.');
        resolve(1);
      });

      this._socket.on('disconnect', () => {
        console.log('[node] Root disconnected.');
      });
    });
  };
}

const connect = async () => {
  const root = new RootSocket();
  await root.connect();
};

connect();
