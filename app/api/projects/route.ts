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
    const projects = db.projects.filter((p) => p.userId === userId);

    return NextResponse.json({ projects }, { status: 200 });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, title, description, trackingMethod, targetValue } = body;

    if (!userId || !title || !trackingMethod) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const db = getDatabase();

    const newProject = {
      id: generateId('proj'),
      userId,
      title,
      description: description || '',
      trackingMethod,
      targetValue: targetValue || undefined,
      currentValue: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.projects.push(newProject);
    saveDatabase(db);

    return NextResponse.json({ project: newProject }, { status: 201 });
  } catch (error) {
    console.error('Error creating project:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, title, description, trackingMethod, targetValue, currentValue } = body;

    if (!id) {
      return NextResponse.json({ error: 'Project ID required' }, { status: 400 });
    }

    const db = getDatabase();
    const projectIndex = db.projects.findIndex((p) => p.id === id);

    if (projectIndex === -1) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    db.projects[projectIndex] = {
      ...db.projects[projectIndex],
      title: title || db.projects[projectIndex].title,
      description: description !== undefined ? description : db.projects[projectIndex].description,
      trackingMethod: trackingMethod || db.projects[projectIndex].trackingMethod,
      targetValue: targetValue !== undefined ? targetValue : db.projects[projectIndex].targetValue,
      currentValue: currentValue !== undefined ? currentValue : db.projects[projectIndex].currentValue,
      updatedAt: new Date().toISOString(),
    };

    saveDatabase(db);

    return NextResponse.json({ project: db.projects[projectIndex] }, { status: 200 });
  } catch (error) {
    console.error('Error updating project:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Project ID required' }, { status: 400 });
    }

    const db = getDatabase();
    const projectIndex = db.projects.findIndex((p) => p.id === id);

    if (projectIndex === -1) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    db.projects.splice(projectIndex, 1);
    db.progressEntries = db.progressEntries.filter((e) => e.projectId !== id);
    saveDatabase(db);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Error deleting project:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
