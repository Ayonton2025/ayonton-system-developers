declare module 'paystack' {
  function Paystack(secretKey: string): {
    transaction: {
      initialize: (data: any) => Promise<any>;
      verify: (reference: string) => Promise<any>;
    };
  };
  export = Paystack;
}