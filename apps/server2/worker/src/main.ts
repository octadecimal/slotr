// console.clear();
console.log('\n\n===========================================================\n\n');
import { connect, Socket } from 'socket.io-client';

/**
 * Maintains a connect to the root server socket.
 */
export class RootSocket {
  private _socket: Socket;

  /**
   * Constructor.
   */
  public constructor() {
    this._socket = connect('http://localhost:3000', { transports: ['websocket'] });
    this.addListeners();
  }

  /**
   * Adds socket listeners.
   */
  private addListeners() {
    // Listen for socket connection
    this._socket.on('connect', () => this.onConnect());

    // Handle incoming message
    this._socket.on('message', message => {
      console.log('[message]', message);
    });
  }

  /**
   * Event: Socket connected.
   */
  private onConnect() {
    console.log('[connect]', this._socket.id);

    // Announce status
    this._socket.send({ type: 'status', payload: { jobsRunning: 0 } });
  }
}

export class ProgramRunner {
  public constructor(js: string) {
    js;
  }
}

new RootSocket();
