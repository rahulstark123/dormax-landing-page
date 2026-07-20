import { create } from "zustand";

type CursorType = "default" | "hover";

interface UIState {
  cursorType: CursorType;
  setCursorType: (type: CursorType) => void;
}

export const useStore = create<UIState>((set) => ({
  cursorType: "default",
  setCursorType: (cursorType) => set({ cursorType }),
}));
