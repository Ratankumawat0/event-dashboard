"use client";

import { useEffect, useState } from "react";
import EventForm from "@/components/EventForm";
import AttendeeForm from "@/components/AttendeeForm";

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [attendees, setAttendees] = useState<Record<number, any[]>>({});

  async function loadEvents() {
    const res = await fetch("/api/events");
    const data = await res.json();
    setEvents(data);
  }

  async function loadAttendees(eventId: number) {
    const res = await fetch(`/api/attendees?eventId=${eventId}`);
    const data = await res.json();
    setAttendees(prev => ({ ...prev, [eventId]: data }));
  }

  useEffect(() => {
    loadEvents();
  }, []);

  return (
    <div style={{ maxWidth: 700 }}>
      <h2>Create Event</h2>
      <EventForm onSuccess={loadEvents} />

      <hr style={{ margin: "20px 0" }} />

      {events.map(event => {
        const eventAttendees = attendees[event.id] || [];
        const isFull = eventAttendees.length >= event.capacity;

        return (
          <div
            key={event.id}
            style={{
              border: "1px solid #ccc",
              padding: 15,
              marginBottom: 20,
            }}
          >
            <h3>{event.title}</h3>
            <p>{event.description}</p>
            <p>
              {eventAttendees.length} / {event.capacity} Attendees
            </p>

            <AttendeeForm
              eventId={event.id}
              disabled={isFull}
              onSuccess={() => loadAttendees(event.id)}
            />

            {isFull && <p style={{ color: "red" }}>Event is full</p>}

            <button
              onClick={() => loadAttendees(event.id)}
              style={{ marginTop: 10 }}
            >
              View Attendees
            </button>

            <ul>
              {eventAttendees.map(a => (
                <li key={a.id}>
                  {a.name} – {a.email}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
