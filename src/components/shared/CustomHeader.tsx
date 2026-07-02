import { Sparkles, Sun } from "lucide-react";

export const CustomHeader = () => {
  return (
    <>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-[0_6px_0_0_oklch(0.55_0.17_32)]">
            <Sparkles className="size-6" />
          </div>
          <div>
            <h1 className="font-heading text-2xl font-700 leading-none text-foreground">
              Tareas
            </h1>
            <p className="text-sm text-muted-foreground">
              Tu lista de pendientes feliz
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-(--joy-yellow)/30 px-4 py-2 text-sm font-700 text-[oklch(0.5_0.13_70)]">
          <Sun className="size-4" />
          Buen día
        </div>
      </div>
    </>
  );
};
