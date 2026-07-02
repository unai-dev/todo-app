import { Plus } from "lucide-react";
import { useState, type FC } from "react";

interface Props {
  onQuery: (query: string) => void;
}

export const AddBar: FC<Props> = ({ onQuery }) => {
  const [query, setQuery] = useState("");

  const handleQuery = () => {
    onQuery(query);
    setQuery("");
  };

  return (
    <>
      <section className="rounded-3xl bg-card p-4 shadow-[0_10px_30px_-12px_oklch(0.4_0.1_40/0.35)]">
        <div className="flex items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleQuery();
            }}
            placeholder="¿Qué quieres lograr hoy?"
            className="min-w-0 flex-1 rounded-2xl bg-muted px-4 py-3 text-base text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
          />
          <button
            onClick={handleQuery}
            aria-label="Agregar tarea"
            className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[0_5px_0_0_oklch(0.55_0.17_32)] transition-transform active:translate-y-1 active:shadow-none"
          >
            <Plus className="size-6" />
          </button>
        </div>
      </section>
    </>
  );
};
