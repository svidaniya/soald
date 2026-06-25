import type { ReactNode } from "react"
import type { NavItem, PageId } from "../types"

//#region App Layout
type AppLayoutProps = {
    children: ReactNode,
    activePage: PageId,
    navItems: NavItem[],
    onAddProduct: () => void,
    onNavigate: (page: PageId) => void
}

export function AppLayout({ children, activePage, navItems, onAddProduct, onNavigate }: AppLayoutProps) {
    return <div className="min-h-screen">
        <div className="flex">

            <SideBar onNavigate={onNavigate} activePage={activePage} navItems={navItems} />
            <main className="min-w-0 flex-1 lg:pl-72">
                <NavBar onAddProduct={onAddProduct}></NavBar>
                <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">{children}</div>
            </main>

        </div>

    </div>
}

//#endregion


//#region NavBar
type NavBarProps = {
    onAddProduct: () => void
}

function NavBar({ onAddProduct }: NavBarProps) {
    return <header className="sticky top-0 z-50 h-20 border-b border-white/10 bg-dark/80 backdrop-blur-md">
        <div className="mx-auto h-full flex max-w-7xl items-center justify-between gap-4 px-4 py-8 md:px-8">
            <button
                aria-label="Abrir menu"
                className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 text-white/76 lg:hidden"

                type="button"
            >
                <i className="ph ph-list text-xl"></i>
            </button>

            <div className="hidden min-w-0 flex-1 items-center gap-3 rounded-lg border border-white/10 bg-white/[0.055] px-4 md:flex">
                <i className="ph ph-magnifying-glass"></i>
                <input
                    className="h-11 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/38"
                    placeholder="Buscar produto, marketplace ou alerta"
                />
            </div>

            <button
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-dark transition hover:bg-white"
                onClick={onAddProduct}
                type="button"
            >
                <i className="ph ph-package text-xl"></i> Novo produto
            </button>
        </div>
    </header>


}


//#endregion

//#region SideBar

type SideBarProps = {
    activePage: PageId,
    navItems: NavItem[],
    onNavigate: (page: PageId) => void
}
function SideBar({ activePage, navItems, onNavigate }: SideBarProps) {
    return <div className="hidden lg:block w-72 border-r border-white/10 inset-y-0 px-5 py-6 fixed">
        <SideBarContent onNavigate={onNavigate} activePage={activePage} navItems={navItems} />
    </div>
}

type SideBarContentProps = {
    activePage: PageId,
    navItems: NavItem[],
    onNavigate: (page: PageId) => void
}
function SideBarContent({ activePage, navItems, onNavigate }: SideBarContentProps) {
    return <div className="h-full flex flex-col">
        <div className="mb-8 flex items-center justify-between">
            <button className="flex items-center gap-3 text-left" type="button">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary text-dark">
                    <i className="ph ph-lightning text-xl"></i>
                </span>
                <span>
                    <strong className="block text-lg font-semibold text-white">Soald</strong>
                    <span className="text-xs text-white/45">Price monitoring</span>
                </span>
            </button>

        </div>

        <div className="flex flex-col gap-3">
            {
                navItems.map(navItem => {
                    return <button
                        key={navItem.id}
                        onClick={() => onNavigate(navItem.id)}
                        className={`flex transition h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-semibold ${activePage === navItem.id ? "bg-white text-dark" : ""} `} type="button">
                        <i className={`ph ph-${navItem.icon} text-xl`}></i> {navItem.label}
                    </button>
                })
            }

        </div>


    </div>

}

//#endregion
