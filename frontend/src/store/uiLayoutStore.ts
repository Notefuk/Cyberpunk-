import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// [Claude Code · 2026-12-03] Retoque visual: los controles para acomodar el HUD de combate solo se ven al editar.
export const useUiLayoutStore = create<{ editPanels: boolean; toggleEditPanels: () => void }>()(
  persist(
    (set) => ({
      editPanels: false,
      toggleEditPanels: () => set((s) => ({ editPanels: !s.editPanels }))
    }),
    { name: 'cpr_ui_layout_v1' }
  )
);

/** Evento para ir a una pestaña desde cualquier vista (lo escucha App.tsx). */
export const GO_TAB_EVENT = 'cpr:go-tab';
export const goToTab = (tab: string) => window.dispatchEvent(new CustomEvent(GO_TAB_EVENT, { detail: tab }));
