export interface PaymentProvider {
  processPayment(amount: number, metadata?: any): Promise<{ success: boolean; transactionId: string }>;
}

class TelebirrProvider implements PaymentProvider {
  async processPayment(amount: number) {
    console.log(`Processing ${amount} via Telebirr...`);
    // Mock processing delay
    await new Promise(res => setTimeout(res, 500));
    return { success: true, transactionId: `TB-${Date.now()}` };
  }
}

class CbeBirrProvider implements PaymentProvider {
  async processPayment(amount: number) {
    console.log(`Processing ${amount} via CBE Birr...`);
    await new Promise(res => setTimeout(res, 500));
    return { success: true, transactionId: `CBE-${Date.now()}` };
  }
}

class CashProvider implements PaymentProvider {
  async processPayment(amount: number) {
    return { success: true, transactionId: `CASH-${Date.now()}` };
  }
}

class CardProvider implements PaymentProvider {
  async processPayment(amount: number) {
    return { success: true, transactionId: `CARD-${Date.now()}` };
  }
}

export class PaymentFactory {
  static getProvider(method: string): PaymentProvider {
    switch (method.toUpperCase()) {
      case 'TELEBIRR':
        return new TelebirrProvider();
      case 'CBE_BIRR':
        return new CbeBirrProvider();
      case 'CARD':
        return new CardProvider();
      case 'CASH':
      default:
        return new CashProvider();
    }
  }
}
