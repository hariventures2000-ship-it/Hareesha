import type { ReactNode } from "react";
import { LedgerDesktop, LedgerMobile, LoomfolkDesktop, LoomfolkMobile, NadiAlert, NadiBoard, NadiQueue, SaltlineDesktop, SaltlineMobile } from "./others";
import { TorqueDesktop, TorqueMobile } from "./torque";

/** Screens for each project. Add an entry with <Image> screenshots when a real project is published. */
export const screens: Record<string, { desktop: ReactNode; mobile: ReactNode; backdrop: string }> = {
  torque: { desktop: <TorqueDesktop />, mobile: <TorqueMobile />, backdrop: "#17675d" },
  loomfolk: { desktop: <LoomfolkDesktop />, mobile: <LoomfolkMobile />, backdrop: "#d9c9ae" },
  nadi: { desktop: <NadiBoard />, mobile: <NadiQueue />, backdrop: "#f0b8a4" },
  saltline: { desktop: <SaltlineDesktop />, mobile: <SaltlineMobile />, backdrop: "#9cc4c4" },
  "pocket-ledger": { desktop: <LedgerDesktop />, mobile: <LedgerMobile />, backdrop: "#e6dfc0" },
};
export const extraScreen: Record<string, ReactNode> = { nadi: <NadiAlert /> };
