import { Sparkles } from "lucide-react";

export default function LoginPlaceholder() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center">
        <Sparkles className="text-purple mx-auto mb-4" size={32} />
        <h1 className="font-display italic text-3xl text-white mb-2">Sesión cerrada</h1>
        <p className="text-muted text-sm">Aquí irá la pantalla de login real.</p>
      </div>
    </div>
  );
}