import { NextRequest, NextResponse } from 'next/server';
import { getDatabase, saveDatabase, generateId } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 });
    }

    const db = getDatabase();
    const targets = db.targets.filter((t) => t.userId === userId);

    return NextResponse.json({ targets }, { status: 200 });
  } catch (error) {
    console.error('Error fetching targets:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, title, description, targetValue, startDate, endDate, projectIds, trackingMethod } = body;

    if (!userId || !title || !targetValue || !startDate || !endDate || !trackingMethod) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const db = getDatabase();

    const newTarget = {
      id: generateId('target'),
      userId,
      title,
      description: description || '',
      targetValue,
      currentValue: 0,
      startDate,
      endDate,
      projectIds: projectIds || [],
      trackingMethod,
      createdAt: new Date().toISOString(),
    };

    db.targets.push(newTarget);
    saveDatabase(db);

    return NextResponse.json({ target: newTarget }, { status: 201 });
  } catch (error) {
    console.error('Error creating target:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, currentValue } = body;

    if (!id) {
      return NextResponse.json({ error: 'Target ID required' }, { status: 400 });
    }

    const db = getDatabase();
    const targetIndex = db.targets.findIndex((t) => t.id === id);

    if (targetIndex === -1) {
      return NextResponse.json({ error: 'Target not found' }, { status: 404 });
    }

    if (currentValue !== undefined) {
      db.targets[targetIndex].currentValue = currentValue;
    }

    saveDatabase(db);

    return NextResponse.json({ target: db.targets[targetIndex] }, { status: 200 });
  } catch (error) {
    console.error('Error updating target:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Target ID required' }, { status: 400 });
    }

    const db = getDatabase();
    const targetIndex = db.targets.findIndex((t) => t.id === id);

    if (targetIndex === -1) {
      return NextResponse.json({ error: 'Target not found' }, { status: 404 });
    }

    db.targets.splice(targetIndex, 1);
    saveDatabase(db);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Error deleting target:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
