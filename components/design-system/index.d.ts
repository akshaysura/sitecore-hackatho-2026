// Types for the recovered design-system barrel. The components are recovered
// JavaScript with no type annotations, so their props are declared loosely
// here (permissive props, no required-prop inference). The adherence lint rules
// enforce the real per-component prop contracts. Runtime comes from index.js.
import type { ComponentType } from "react";

type AnyComponent = ComponentType<Record<string, unknown>>;

export const AwardRow: AnyComponent;
export const Countdown: AnyComponent;
export const Logo: AnyComponent;
export const Stat: AnyComponent;
export const TeamCard: AnyComponent;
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
