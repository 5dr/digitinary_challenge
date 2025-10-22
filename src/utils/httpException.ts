class HttpException extends Error {
  status: number;
  message: any;
  context: any;
  constructor(status: number, message: string, context: any = {}) {
    super(message);
    this.status = status;
    this.message = message;
    this.context = context;
  }
}

export default HttpException;
