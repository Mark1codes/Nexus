import Header from "@/components/layout/header"
import CartContent from "@/components/cart/cart-content"
import Footer from "@/components/layout/footer"

export default function CartPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <CartContent />
      </main>
      <Footer />
    </div>
  )
}
