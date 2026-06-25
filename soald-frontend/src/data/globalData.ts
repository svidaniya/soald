import type { NavItem, RefreshInterval } from "@/types";

export const globalNavItems: NavItem[] = [
    { id: 'products', label: 'Produtos', icon: 'tag' },
    { id: 'dashboard', label: 'Dashboard', icon: 'chart-line' },
    { id: 'settings', label: 'Configurações', icon: 'gear' },
]

export const globalRefreshIntervals: Record<string, RefreshInterval> = {
    "default": {
        id: "default",
        label: "Padrão",
        time: "1 dia"
    },
    "fast": {
        id: "fast",
        label: "Rápida",
        time: "1 hora"
    }

}
