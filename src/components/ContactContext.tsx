"use client";

import { createContext, useCallback, useContext, useState } from "react";

type Ctx = { open: boolean; program?: string; openContact: (program?: string) => void; close: () => void };
const ContactCtx = createContext<Ctx>({ open: false, openContact: () => {}, close: () => {} });

export function ContactProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [program, setProgram] = useState<string>();
  const openContact = useCallback((p?: string) => {
    setProgram(p);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  return <ContactCtx.Provider value={{ open, program, openContact, close }}>{children}</ContactCtx.Provider>;
}

export const useContact = () => useContext(ContactCtx);

/** A button that opens the Talk to us panel. */
export function ContactButton({ children, className, program }: { children: React.ReactNode; className?: string; program?: string }) {
  const { openContact } = useContact();
  return (
    <button type="button" className={className} onClick={() => openContact(program)}>
      {children}
    </button>
  );
}
