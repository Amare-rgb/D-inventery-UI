import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(req: Request) {
  try {
    // 1. Fetch all stock levels
    const stockLevels = await prisma.stockLevel.findMany({
      include: {
        product: true,
      }
    });

    // 2. Fetch sales from the last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentSales = await prisma.salesTransactionItem.findMany({
      where: {
        salesTransaction: {
          createdAt: {
            gte: sevenDaysAgo
          }
        }
      },
    });

    // Calculate daily velocity per product
    const productVelocity: Record<string, number> = {};
    for (const sale of recentSales) {
      productVelocity[sale.productId] = (productVelocity[sale.productId] || 0) + sale.quantity;
    }

    // Convert total 7-day sales to daily velocity
    for (const id in productVelocity) {
      productVelocity[id] = productVelocity[id] / 7;
    }

    // Calculate "Days of Stock Remaining"
    const predictiveStock = stockLevels.map(stock => {
      const dailyVelocity = productVelocity[stock.productId] || 0; // 0 means no recent sales
      const daysRemaining = dailyVelocity > 0 ? (stock.quantity / dailyVelocity) : 999;
      
      return {
        ...stock,
        dailyVelocity,
        daysRemaining: Math.round(daysRemaining)
      };
    });

    const criticalItems = predictiveStock.filter(s => s.daysRemaining <= 3);
    const lowItems = predictiveStock.filter(s => s.daysRemaining > 3 && s.daysRemaining <= 7);

    return NextResponse.json({
      criticalCount: criticalItems.length,
      lowCount: lowItems.length,
      predictiveStock
    });

  } catch (error: any) {
    console.error('Dashboard Analytics Error:', error);
    return NextResponse.json({ error: 'Failed to fetch dashboard data' }, { status: 500 });
  }
}
