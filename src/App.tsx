import EvaluationPage from './mvc/views/EvaluationPage';

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-border/70 bg-surface/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <h1 className="text-2xl font-semibold">SoftCheck</h1>
          <p className="text-sm text-muted">Evaluación de calidad — MVC + Factory</p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <EvaluationPage />
      </main>
    </div>
  );
}
