import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { triggerSSEEvent } from '../stream/route';
import { PaymentFactory } from '@/lib/payments/paymentAdapter';

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { branchId, items, paymentMethod } = body;
    // items: { productId: string, quantity: number, unitPrice: number }[]

    if (!branchId || !items || items.length === 0) {
      return NextResponse.json({ error: 'Invalid request data' }, { status: 400 });
    }

    let totalAmount = 0;
    items.forEach((item: any) => totalAmount += item.quantity * item.unitPrice);

    // Process payment using the adapter
    const provider = PaymentFactory.getProvider(paymentMethod || 'CASH');
    const paymentResult = await provider.processPayment(totalAmount);
    if (!paymentResult.success) {
      return NextResponse.json({ error: 'Payment failed' }, { status: 400 });
    }

    // Process atomically using interactive transaction
    const transactionResult = await prisma.$transaction(async (tx) => {
      // 1. Verify stock and deduct
      for (const item of items) {

        const stock = await tx.stockLevel.findUnique({
          where: {
            productId_branchId: {
              productId: item.productId,
              branchId: branchId,
            }
          }
        });

        if (!stock || stock.quantity < item.quantity) {
          throw new Error(`Insufficient stock for product ${item.productId}`);
        }

        await tx.stockLevel.update({
          where: { id: stock.id },
          data: { quantity: { decrement: item.quantity } }
        });
      }

      // 2. Create the Sales Transaction record
      const user = await tx.user.findFirst();
      if (!user) throw new Error('No user found');

      const sale = await tx.salesTransaction.create({
        data: {
          branchId,
          userId: user.id,
          totalAmount,
          paymentMethod: paymentMethod || 'CASH',
          items: {
            create: items.map((item: any) => ({
              productId: item.productId,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
            }))
          }
        }
      });

      return sale;
    });

    triggerSSEEvent('stock_update', { branchId, timestamp: new Date().toISOString() });

    return NextResponse.json(transactionResult);
  } catch (error: any) {
    console.error('POS Transaction Error:', error);
    return NextResponse.json({ error: error.message || 'Transaction failed' }, { status: 500 });
  }
}
