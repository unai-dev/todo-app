import type { FC } from "react";

interface Props {
  progress: number;
  doneCount: number;
  total: number;
}

export const ProgressBar: FC<Props> = ({ doneCount, progress, total }) => {
  return (
    <>
      <div className="rounded-3xl bg-card p-5 shadow-[0_10px_30px_-12px_oklch(0.4_0.1_40/0.35)]">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="font-heading text-lg font-600 text-foreground">
              {progress === 100 ? "¡Todo listo! 🎉" : "Tu progreso de hoy"}
            </p>
            <p className="text-sm text-muted-foreground">
              {doneCount} de {total} tareas completadas
            </p>
          </div>
          <span className="font-heading text-3xl font-700 text-primary">
            {progress}%
          </span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </>
  );
};
