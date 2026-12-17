import type { Metadata } from "next";
import DonettoStudy from "./donettoStudy";

export const metadata: Metadata = {
  title: "Donetto — Beef House & Bistro | Julia Koszczoł",
  description: "Identyfikacja wizualna, menu i zdjęcie produktowe Donetto. Case study projektu dla bistro z krótką ofertą burgerów ze 100% wołowiny.",
};

export default function DonettoPage() {
  return <DonettoStudy />;
}
