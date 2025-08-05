import { create } from "zustand";

export interface TOTP {
  ID: number;
  secret: string;
  issuer: string;
  label: string;
  algorithm: string;
  digits: number;
  period: number;
}

interface TOTPsState {
  totps: TOTP[];
  add: (totp: TOTP) => void;
  remove: (step: number) => void;
  update: (step: number, updatedTOTP: Partial<TOTP>) => void;
  clear: () => void;
}

export const useTOTPs = create<TOTPsState>((set) => ({
  totps: [],
  add: (totp) =>
    set((state) => ({
      totps: [...state.totps, totp],
    })),
  remove: (id) =>
    set((state) => ({
      totps: state.totps.filter((totp) => totp.ID !== id),
    })),
  update: (id, updatedTOTP) =>
    set((state) => ({
      totps: state.totps.map((totp) => (totp.ID === id ? { ...totp, ...updatedTOTP } : totp)),
    })),
  clear: () =>
    set(() => ({
      totps: [],
    })),
}));
