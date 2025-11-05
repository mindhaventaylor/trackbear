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
    const userLeaderboards = db.leaderboards.filter(
      (lb) => lb.ownerId === userId || lb.memberIds.includes(userId)
    );

    return NextResponse.json({ leaderboards: userLeaderboards }, { status: 200 });
  } catch (error) {
    console.error('Error fetching leaderboards:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { ownerId, title, description, trackingPeriod } = body;

    if (!ownerId || !title || !trackingPeriod) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const db = getDatabase();

    const newLeaderboard = {
      id: generateId('board'),
      ownerId,
      title,
      description: description || '',
      memberIds: [ownerId],
      trackingPeriod,
      createdAt: new Date().toISOString(),
    };

    db.leaderboards.push(newLeaderboard);
    saveDatabase(db);

    return NextResponse.json({ leaderboard: newLeaderboard }, { status: 201 });
  } catch (error) {
    console.error('Error creating leaderboard:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, memberIds } = body;

    if (!id) {
      return NextResponse.json({ error: 'Leaderboard ID required' }, { status: 400 });
    }

    const db = getDatabase();
    const leaderboardIndex = db.leaderboards.findIndex((lb) => lb.id === id);

    if (leaderboardIndex === -1) {
      return NextResponse.json({ error: 'Leaderboard not found' }, { status: 404 });
    }

    if (memberIds) {
      db.leaderboards[leaderboardIndex].memberIds = memberIds;
    }

    saveDatabase(db);

    return NextResponse.json({ leaderboard: db.leaderboards[leaderboardIndex] }, { status: 200 });
  } catch (error) {
    console.error('Error updating leaderboard:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Leaderboard ID required' }, { status: 400 });
    }

    const db = getDatabase();
    const leaderboardIndex = db.leaderboards.findIndex((lb) => lb.id === id);

    if (leaderboardIndex === -1) {
      return NextResponse.json({ error: 'Leaderboard not found' }, { status: 404 });
    }

    db.leaderboards.splice(leaderboardIndex, 1);
    saveDatabase(db);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Error deleting leaderboard:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
