import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <main className="min-h-[70vh] bg-[#f8f7f5] pt-48 pb-24 px-6 flex flex-col items-center justify-center text-center">
      <p className="font-sans font-semibold tracking-[0.3em] text-[10px] md:text-xs uppercase mb-4 text-[#b09977]">Error 404</p>
      <h1 className="font-serif text-5xl md:text-6xl text-primary mb-6">
        Page <span className="italic">Not Found</span>
      </h1>
      <p className="text-ink/60 font-light max-w-md mb-10">The page you're looking for may have moved. Try one of these instead:</p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link to="/" className="bg-primary text-white font-sans font-semibold tracking-[0.2em] text-[10px] uppercase px-8 py-4 hover:bg-ink transition-all">Home</Link>
        <Link to="/monthly-promotions" className="border border-primary/30 text-primary font-sans font-semibold tracking-[0.2em] text-[10px] uppercase px-8 py-4 hover:bg-primary hover:text-white transition-all">December Specials</Link>
        <Link to="/contact" className="border border-primary/30 text-primary font-sans font-semibold tracking-[0.2em] text-[10px] uppercase px-8 py-4 hover:bg-primary hover:text-white transition-all">Contact</Link>
      </div>
    </main>
  );
}
