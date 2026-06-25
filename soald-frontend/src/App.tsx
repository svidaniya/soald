import { useState, type JSX } from "react";
import { AppLayout } from "./layouts/AppLayout"
import type { PageId, NavItem, NewUserProductForm } from "./types";
import { ProductsPage } from "./pages/ProductsPage";
import { DashboardPage } from "./pages/DashboardPage";
import { AddProductModal } from "./components/AddProductModal";
import { globalNavItems } from "./data/globalData";





function App() {
  const [activePage, setActivePage] = useState<PageId>('products')
  const [isAddProductOpen, setIsAddProductOpen] = useState(false)

  const pages : Record<PageId,JSX.Element> = {
    products: <ProductsPage></ProductsPage>,
    dashboard: <DashboardPage></DashboardPage>,
    settings: <ProductsPage></ProductsPage>
  }

  const handleAddProduct = (form: NewUserProductForm) => {
    console.log('Novo produto', form)
  }

  return (
    <>
    <div>
      <AppLayout
        onAddProduct={() => setIsAddProductOpen(true)}
        onNavigate={(page: PageId) => { setActivePage(page) }}
        activePage={activePage}
        navItems={globalNavItems}
      >
        {pages[activePage]}

      </AppLayout>
    </div>
    <AddProductModal
      isOpen={isAddProductOpen}
      onClose={() => setIsAddProductOpen(false)}
      onSubmit={handleAddProduct}
    />

    </>
  )
}

export default App
