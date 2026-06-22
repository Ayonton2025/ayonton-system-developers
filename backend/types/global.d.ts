declare module 'paystack' {
  const paystack: any;
  export default paystack;
}

declare module 'flutterwave-node-v3' {
  const flw: any;
  export default flw;
}

declare namespace Express {
  interface Request {
    user?: any;
    session?: any;
    files?: any;
  }
}

interface User {
  _id: any;
  name: string;
  email: string;
  [key: string]: any;
}

interface Project {
  _id: any;
  title?: string;
  [key: string]: any;
}