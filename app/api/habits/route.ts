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
    const habits = db.habits.filter((h) => h.userId === userId);

    return NextResponse.json({ habits }, { status: 200 });
  } catch (error) {
    console.error('Error fetching habits:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, title, description, frequency } = body;

    if (!userId || !title || !frequency) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const db = getDatabase();

    const newHabit = {
      id: generateId('habit'),
      userId,
      title,
      description: description || '',
      frequency,
      currentStreak: 0,
      longestStreak: 0,
      completedDates: [],
      createdAt: new Date().toISOString(),
    };

    db.habits.push(newHabit);
    saveDatabase(db);

    return NextResponse.json({ habit: newHabit }, { status: 201 });
  } catch (error) {
    console.error('Error creating habit:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, date } = body;

    if (!id || !date) {
      return NextResponse.json({ error: 'Habit ID and date required' }, { status: 400 });
    }

    const db = getDatabase();
    const habitIndex = db.habits.findIndex((h) => h.id === id);

    if (habitIndex === -1) {
      return NextResponse.json({ error: 'Habit not found' }, { status: 404 });
    }

    const habit = db.habits[habitIndex];

    if (!habit.completedDates.includes(date)) {
      habit.completedDates.push(date);
      habit.completedDates.sort();

      const sortedDates = habit.completedDates.map(d => new Date(d)).sort((a, b) => a.getTime() - b.getTime());
      let currentStreak = 1;
      let tempStreak = 1;

      for (let i = sortedDates.length - 1; i > 0; i--) {
        const diff = Math.floor((sortedDates[i].getTime() - sortedDates[i - 1].getTime()) / (1000 * 60 * 60 * 24));
        if (diff === 1) {
          tempStreak++;
          currentStreak = tempStreak;
        } else {
          break;
        }
      }

      habit.currentStreak = currentStreak;
      habit.longestStreak = Math.max(habit.longestStreak, currentStreak);
    }

    saveDatabase(db);

    return NextResponse.json({ habit }, { status: 200 });
  } catch (error) {
    console.error('Error updating habit:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Habit ID required' }, { status: 400 });
    }

    const db = getDatabase();
    const habitIndex = db.habits.findIndex((h) => h.id === id);

    if (habitIndex === -1) {
      return NextResponse.json({ error: 'Habit not found' }, { status: 404 });
    }

    db.habits.splice(habitIndex, 1);
    saveDatabase(db);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Error deleting habit:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
