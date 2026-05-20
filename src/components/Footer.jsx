import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-brutal-ink text-brutal-paper">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-mono text-sm">
          <span className="text-brutal-green">$</span> echo "Let's connect and build something amazing together!"
        </div>
        <div className="font-mono text-xs text-brutal-paper/60">
          © {new Date().getFullYear()} {profile.name} 
        </div>
      </div>
    </footer>
  );
}
