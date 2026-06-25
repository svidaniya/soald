import { PageTitle } from "../components/PageTitle"
import { ProductCard } from "../components/ProductCard"
import { products } from "../data/mockProducts"
import type { Product } from "../types"
export function ProductsPage() {
    const _products: Product[] = products
    return <>
        <PageTitle eyebrow="PRODUTOS" title="Lista de produtos monitorados" description="Acompanhe preco atual, menor historico, alvo e status de cada marketplace."></PageTitle>
        <div className="flex flex-col gap-3">
            {_products.map(product =>
                <ProductCard key={product.id} product={product} ></ProductCard>
            )
            }
        </div>

    </>
}