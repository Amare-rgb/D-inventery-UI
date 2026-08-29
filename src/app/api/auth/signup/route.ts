import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { name, email, password, role } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Map role to standard format (or default to Cashier if omitted or invalid)
    // Allowed Roles: 'Owner/Admin', 'Branch Manager', 'Cashier', 'Inventory Clerk', 'Procurement Officer'
    const allowedRoles = ['Owner/Admin', 'Branch Manager', 'Cashier', 'Inventory Clerk', 'Procurement Officer'];
    const assignedRole = allowedRoles.includes(role) ? role : 'Cashier';

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: assignedRole,
      }
    });

    // Return the user without the password
    const { password: _, ...userWithoutPassword } = user;
    return NextResponse.json(userWithoutPassword, { status: 201 });

  } catch (error: any) {
    console.error('Signup Error:', error);
    return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
  }
}
