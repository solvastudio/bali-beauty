import React, { createContext, useContext, useState } from "react";

interface BranchModalContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const BranchModalContext = createContext<BranchModalContextType | undefined>(undefined);

export const BranchModalProvider = ({ children }: { children: React.ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <BranchModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </BranchModalContext.Provider>
  );
};

export const useBranchModal = () => {
  const context = useContext(BranchModalContext);
  if (!context) {
    throw new Error("useBranchModal must be used within a BranchModalProvider");
  }
  return context;
};
