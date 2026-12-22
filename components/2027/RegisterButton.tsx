import { EVENTBRITE_URL } from '@/lib/event2027';

export default function RegisterButton({ children }: { children: React.ReactNode }) {
  return (
    <a
      href={EVENTBRITE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block rounded-full bg-bmhw-mint px-9 py-4 text-lg font-bold text-bmhw-ink shadow-md transition hover:brightness-95 hover:shadow-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-bmhw-teal/50"
    >
      {children}
    </a>
  );
}
