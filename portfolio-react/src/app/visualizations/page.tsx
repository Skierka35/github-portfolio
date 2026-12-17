import type { Metadata } from "next";
import VisualizationsPage from "./visualizationsPage";

export const metadata: Metadata = {
  title: "Retusz i wizualizacje AI — Julia Koszczoł",
  description: "Retusz zdjęć produktowych, aranżacje 3D i wizualizacje z wykorzystaniem AI. Tekstylia, wnętrza, ogród i reklama produktowa.",
};

export default function Page() {
  return <VisualizationsPage />;
}
