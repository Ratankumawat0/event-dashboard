import { prisma } from "../../../lib/prisma";

import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const eventId = Number(searchParams.get("eventId"));

  const attendees = await prisma.attendee.findMany({
    where: { eventId },
    orderBy: { createdAt: "asc" },
  });

  return NextResponse.json(attendees);
}

export async function POST(req: Request) {
  const body = await req.json();

  const event = await prisma.event.findUnique({
    where: { id: body.eventId },
    include: { attendees: true },
  });

  if (!event) {
    return NextResponse.json(
      { message: "Event not found" },
      { status: 404 }
    );
  }

  if (event.attendees.length >= event.capacity) {
    return NextResponse.json(
      { message: "Event is full" },
      { status: 400 }
    );
  }

  const attendee = await prisma.attendee.create({
    data: {
      name: body.name,
      email: body.email,
      eventId: body.eventId,
    },
  });

  return NextResponse.json(attendee);
}
