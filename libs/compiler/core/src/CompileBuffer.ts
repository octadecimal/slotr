export class CompileBuffer {
  private _buffer: string;
  private _functions: string[];

  /**
   * Constructor.
   */
  public constructor() {
    this._buffer = '';
    this._functions = [];
  }

  /**
   * Returns the buffer.
   */
  public get raw() {
    return this._buffer;
  }

  public get functions(): ReadonlyArray<string> {
    return this._functions;
  }

  /**
   * Writes to the buffer.
   * @param value Value to be written.
   */
  public write(value: string) {
    this._buffer += value;
  }

  public addFunction(fn: string) {
    if (!this._functions.includes(fn)) {
      this._functions.push(fn);
    }
  }
}
