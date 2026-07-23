import DashboardLayout from "@/components/dashboard/dashboard-layout"
import QuickStats from "@/components/dashboard/quick-stats"
import WelcomeBanner from "@/components/dashboard/dashboard-welcome-banner"
import RecommendedProducts from "@/components/product/recommended-products"
import LoyaltyRewards from "@/components/dashboard/loyalty-rewards"
import ReferralProgram from "@/components/dashboard/referral-program"
import PriceComparison from "@/components/dashboard/price-comparison"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Main Content (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          <WelcomeBanner />

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            <QuickStats />
          </div>

          {/* Recommended Products */}
          <RecommendedProducts />

          <PriceComparison />
        </div>

        {/* Side Panel (1/3 width) */}
        <div className="space-y-8 lg:sticky lg:top-24">
          <div>
            <h2 className="text-xl font-semibold mb-4">Your Rewards</h2>
            <LoyaltyRewards />
          </div>

          <ReferralProgram />
        </div>
      </div>
    </DashboardLayout>
  )
}
