// console.clear();
console.log('\n\n===========================================================\n\n');

import * as socketIO from 'socket.io';

/**
 * Socket service wrapping socket.io.
 */
export class RootSocket {
  private _io: socketIO.Server;
  private _workers: Map<string, socketIO.Socket>;

  /**
   * Constructor.
   */
  public constructor() {
    this._io = new socketIO.Server();
    this._workers = new Map();
  }

  /**
   * Destructor.
   */
  public destroy() {
    this.removeListeners();
    this._io.disconnectSockets();
    (this._io as unknown) = undefined;
  }

  /**
   * Starts the server.
   */
  public start() {
    this.addListeners();
    this._io.listen(3000);
  }

  /**
   * Adds listeners to the root socket.
   */
  private addListeners() {
    this._io.on('connection', this.onClientConnected.bind(this));
    console.log('[listen]');
  }

  private addClientListeners(client: socketIO.Socket) {
    client.on('disconnect', () => {
      this._workers.delete(client.id);
      client.disconnect();

      console.log('[workers]', this._workers.keys());
    });

    client.on('message', message => {
      switch (message.type) {
        case 'status':
          console.log(`[info ${client.id}]`, message);
          break;
      }
    });
  }

  /**
   * Adds listeners to the root socket.
   */
  private removeListeners() {
    this._io.removeListener('connection', this.onClientConnected.bind(this));
  }

  /**
   * Event: Client connected.
   */
  private onClientConnected(client: socketIO.Socket) {
    this._workers.set(client.id, client);
    console.log('[workers]', this._workers.keys());

    this.addClientListeners(client);

    console.log('SEND', client.id);
    client.send(`${client.id}`);
  }
}

export class JobRunner {
  public startJob() {
    //
  }
}

new RootSocket().start();
