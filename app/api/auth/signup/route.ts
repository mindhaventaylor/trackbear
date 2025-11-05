import { NextRequest, NextResponse } from 'next/server';
import { getDatabase, saveDatabase, generateId } from '@/lib/db';
import { validateUsername, validateEmail, validatePassword } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  try {
    const { username, email, password } = await request.json();

    if (!validateUsername(username)) {
      return NextResponse.json(
        { error: 'Invalid username. Must be 3-20 characters with only letters, numbers, underscores, and dashes.' },
        { status: 400 }
      );
    }

    if (!validateEmail(email)) {
      return NextResponse.json(
        { error: 'Invalid email address.' },
        { status: 400 }
      );
    }

    if (!validatePassword(password)) {
      return NextResponse.json(
        { error: 'Password must be at least 8 characters.' },
        { status: 400 }
      );
    }

    const db = getDatabase();

    const existingUser = db.users.find(
      (u) => u.username === username || u.email === email
    );

    if (existingUser) {
      return NextResponse.json(
        { error: 'Username or email already exists.' },
        { status: 400 }
      );
    }

    const newUser = {
      id: generateId('user'),
      username,
      email,
      password,
      createdAt: new Date().toISOString(),
    };

    db.users.push(newUser);
    saveDatabase(db);

    const userSession = {
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
    };

    const cookieStore = await cookies();
    cookieStore.set('trackbear_session', JSON.stringify(userSession), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
    });

    return NextResponse.json({ user: userSession }, { status: 201 });
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
