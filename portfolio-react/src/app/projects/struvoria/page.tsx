import type { Metadata } from "next";
import StruvoriaStudy from "./struvoriaStudy";

export const metadata: Metadata = {
  title: "Struvoria | FLUX — Julia Koszczoł",
  description: "Broszura produktowa i reklama na Instagram dla marki Struvoria. Zobacz, jak układ i typografia pomagają uporządkować ofertę FLUX.",
};

export default function StruvoriaPage() {
  return <StruvoriaStudy />;
}
