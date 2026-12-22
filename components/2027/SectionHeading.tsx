export default function SectionHeading({ children, intro }: { children: React.ReactNode; intro?: React.ReactNode }) {
  return (
    <div className="text-center mb-10 md:mb-12">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-bmhw-teal">{children}</h2>
      <div className="mt-4 w-20 h-1.5 rounded-full bg-bmhw-mint mx-auto" />
      {intro && <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-bmhw-ink/80 leading-relaxed">{intro}</p>}
    </div>
  );
}
