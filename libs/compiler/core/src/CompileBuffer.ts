export class CompileBuffer {
  private _buffer: string;

  /**
   * Constructor.
   */
  public constructor() {
    this._buffer = '';
  }

  /**
   * Returns the buffer.
   */
  public get raw() {
    return this._buffer;
  }

  /**
   * Writes to the buffer.
   * @param value Value to be written.
   */
  public write(value: string) {
    this._buffer += value;
  }
}
