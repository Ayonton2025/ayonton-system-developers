declare module 'flutterwave-node-v3' {
  class Flutterwave {
    constructor(publicKey: string, secretKey: string);
    Payment: { initialize: (payload: any) => Promise<any> };
    Transaction: { verify: (params: { tx_ref: string }) => Promise<any> };
  }
  export = Flutterwave;
}