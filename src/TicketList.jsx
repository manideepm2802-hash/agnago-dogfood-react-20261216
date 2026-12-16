import React from 'react';

export function TicketList({ tickets }) {
  const items = tickets || [];
  return (
    <div>
      <h1>Ticket board</h1>
      <ul>
        {items.map((t) => (
          <li key={t.id} data-testid="ticket-row">
            {t.title} ({t.status})
          </li>
        ))}
      </ul>
    </div>
  );
}
