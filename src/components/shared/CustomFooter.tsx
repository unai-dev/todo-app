import type { FC } from "react";

interface Props {
  text: string;
}
export const CustomFooter: FC<Props> = ({ text }) => {
  return (
    <>
      <footer className="mt-auto pt-4 text-center text-sm text-muted-foreground">
        {text}
      </footer>
    </>
  );
};
