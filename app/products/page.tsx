import Header from "@/components/layout/header"
import ProductsGrid from "@/components/product/products-grid"
import Footer from "@/components/layout/footer"

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ProductsGrid />
      </main>
      <Footer />
    </div>
  )
}
