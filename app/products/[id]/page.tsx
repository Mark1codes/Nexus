import Header from "@/components/layout/header"
import ProductDetail from "@/components/product/product-detail"
import Footer from "@/components/layout/footer"

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <ProductDetail productId={params.id} />
      </main>
      <Footer />
    </div>
  )
}
