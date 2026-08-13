"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { GuestListModal } from "@/components/GuestListModal";

interface GuestListContextValue {
  openGuestList: () => void;
  closeGuestList: () => void;
}

const GuestListContext = createContext<GuestListContextValue | null>(null);

export function GuestListProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  const openGuestList = useCallback(() => setOpen(true), []);
  const closeGuestList = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ openGuestList, closeGuestList }),
    [openGuestList, closeGuestList],
  );

  return (
    <GuestListContext.Provider value={value}>
      {children}
      <GuestListModal open={open} onClose={closeGuestList} />
    </GuestListContext.Provider>
  );
}

export function useGuestList() {
  const context = useContext(GuestListContext);
  if (!context) {
    throw new Error("useGuestList must be used within GuestListProvider");
  }
  return context;
}
