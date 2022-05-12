import * as socketIO from 'socket.io';

/**
 * Socket service wrapping socket.io.
 */
export class SocketIO {
  private _io: socketIO.Server;

  /**
   * Constructor.
   */
  public constructor() {
    this._io = new socketIO.Server();
  }

  /**
   * Destructor.
   */
  public destroy() {
    this.removeListeners();
    this._io.disconnectSockets();
    (this._io as unknown) = undefined;
  }

  public start() {
    this.addListeners();
    this._io.listen(3000);
  }

  /**
   * Adds listeners to the root socket.
   */
  private addListeners() {
    this._io.on('connection', this.onClientConnected.bind(this));
  }

  /**
   * Adds listeners to the root socket.
   */
  private removeListeners() {
    this._io.removeListener('connection', this.onClientConnected.bind(this));
  }

  /**
   * Event: Client connected
   */
  private onClientConnected(client: socketIO.Socket) {
    client.on('disconnect', () => {
      //
    });
  }
}
