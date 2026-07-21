// Types for the recovered design-system barrel. The components are recovered
// JavaScript with no type annotations, so their props are declared loosely
// here (permissive props, no required-prop inference). The adherence lint rules
// enforce the real per-component prop contracts. Runtime comes from index.js.
import type { ComponentType } from "react";

type AnyComponent = ComponentType<Record<string, unknown>>;

// TeamCard is typed explicitly: its members prop carries per-member social links
// (name plus optional twitter/linkedin), so the contract is expressed here rather
// than left to AnyComponent. The other components stay loosely typed.
type TeamCardMember = {
  name: string;
  twitter?: string | null;
  linkedin?: string | null;
};
type TeamCardProps = {
  name: string;
  country?: string;
  members?: TeamCardMember[];
  image?: string;
  fallback?: string;
};

export const AwardRow: AnyComponent;
export const Countdown: AnyComponent;
export const Logo: AnyComponent;
export const Stat: AnyComponent;
export const TeamCard: ComponentType<TeamCardProps>;
export const Accordion: AnyComponent;
export const AccordionItem: AnyComponent;
export const Alert: AnyComponent;
export const Badge: AnyComponent;
export const Button: AnyComponent;
export const Card: AnyComponent;
export const Tag: AnyComponent;
export const Checkbox: AnyComponent;
export const Input: AnyComponent;
export const Select: AnyComponent;
