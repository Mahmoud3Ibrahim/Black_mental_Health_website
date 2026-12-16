export default function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-center mb-8 md:mb-10">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-bmhw-amber mb-4 drop-shadow-2xl">{children}</h2>
      <div className="w-24 h-1 bg-gradient-to-r from-transparent via-bmhw-amber to-transparent mx-auto" />
    </div>
  );
}
