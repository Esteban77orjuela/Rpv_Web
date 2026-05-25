// Calendario de eventos (/eventos)
import { EventsHeader } from "@/components/events/EventsHeader";
import { EventCard } from "@/components/events/EventCard";
import { ALL_EVENTS } from "@/data/events";

export function Events() {
  return (
    <div className="w-full min-h-screen bg-background pb-32">
      <EventsHeader />
      <section className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ALL_EVENTS.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
