import FilterSidebar from '../../yusuf/FilterSidebar'
import VehicleGridCard from '../../saidazim/VehicleGridCard'
import VehicleListCard from '../../saidazim/VehicleListCard'
import Pagination from '../../saidazim/Pagination'
import MediaGallery from '../../zafar/MediaGallery'
import DetailHeader from '../../mirzohid/DetailHeader'
import TechnicalSpecs from '../../mirzohid/TechnicalSpecs'
import RecommendedCarousel from '../../shaxriyor/RecommendedCarousel'
import SellerCard from '../../zafar/SellerCard'
import ContactForm from "../../mirzohid/ContactForm"
import AuthModal from '../../akbar/AuthModal'
import DashboardSidebar from '../../shaxriyor/DashboardSidebar'
import MyListingsTable from '../../yusuf/MyListingsTable'
import SavedCarsGrid from '../../saidazim/SavedCarsGrid'
import FormStepper from '../../shaxriyor/FormStepper'
import VehicleBasicInfoForm from '../../yusuf/VehicleBasicInfoForm'
import ImageUploadZone from "../../mirzohid/ImageUploadZone"
import PricingAndSubmitForm from "../../mirzohid/PricingAndSubmitForm"
import BlogHome from '../../zafar/BlogHome'
import ArticleCard from '../../shaxriyor/ArticleCard'
import CompareMatrix from '../../akbar/CompareMatrix'
import StaticInfo from '../../akbar/StaticInfo'
import HeroBanner from '../../zafar/HeroBanner'

const Section = ({ title, student, children }) => (
  <div className="border border-gray-200 rounded-xl p-5 bg-white">
    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
      <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">{student}</span>
      <h2 className="text-sm font-bold text-slate-900">{title}</h2>
    </div>
    {children}
  </div>
)

const StudentWorksGallery = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 space-y-10">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Student Works Gallery</h1>
        <p className="text-sm text-slate-500 mt-1">Barcha talaba komponentlari bir sahifada</p>
      </div>

      {/* Akbar — 9/10 */}
      <Section title="Navbar + AuthModal + CompareMatrix" student="Akbar">
        <div className="relative h-[400px] overflow-hidden rounded-xl border border-gray-100 mb-4">
          <AuthModal />
        </div>
        <div className="mb-4">
          <CompareMatrix />
        </div>
      </Section>

      {/* Zafar — 8/10 */}
      <Section title="BlogHome + HeroBanner + MediaGallery" student="Zafar">
        <p className="text-xs text-slate-500 mb-3">HeroBanner quyida:</p>
        <HeroBanner />
        <div className="mt-4">
          <MediaGallery />
        </div>
        <div className="mt-4">
          <BlogHome />
        </div>
      </Section>

      {/* Yusuf — 8/10 */}
      <Section title="VehicleBasicInfoForm + FilterSidebar + MyListingsTable" student="Yusuf">
        <div className="flex gap-6 mb-4">
          <FilterSidebar />
          <div className="flex-1 min-h-[300px] bg-gray-50 rounded-lg flex items-center justify-center text-xs text-slate-400">Katalog kontenti</div>
        </div>
        <VehicleBasicInfoForm />
        <div className="mt-4">
          <MyListingsTable />
        </div>
      </Section>

      {/* Mirzohid — 7/10 */}
      <Section title="ImageUploadZone + ContactForm + PricingAndSubmitForm" student="Mirzohid">
        <ImageUploadZone />
        <ContactForm />
        <PricingAndSubmitForm />
      </Section>

      {/* Saidazim — 7/10 */}
      <Section title="VehicleGridCard + VehicleListCard + SavedCarsGrid" student="Saidazim">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <VehicleGridCard />
          <VehicleGridCard />
          <VehicleGridCard />
        </div>
        <VehicleListCard />
        <SavedCarsGrid />
      </Section>

      {/* Shaxriyor — 6/10 */}
      <Section title="DashboardSidebar + ArticleCard" student="Shaxriyor">
        <div className="flex gap-4 mb-4">
          <DashboardSidebar />
          <div className="flex-1 min-h-[200px] bg-gray-50 rounded-lg flex items-center justify-center text-xs text-slate-400">Dashboard kontenti</div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ArticleCard />
          <ArticleCard />
          <ArticleCard />
        </div>
      </Section>

      {/* Shaxriyor — 5/10 */}
      <Section title="FormStepper + RecommendedCarousel" student="Shaxriyor">
        <FormStepper />
        <RecommendedCarousel />
      </Section>

      {/* Mirzohid — 5/10 */}
      <Section title="DetailHeader + TechnicalSpecs" student="Mirzohid">
        <DetailHeader />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
          <TechnicalSpecs />
          <div className="bg-gray-50 rounded-lg min-h-[200px] flex items-center justify-center text-xs text-slate-400">Qo'shimcha ma'lumot</div>
        </div>
      </Section>

      {/* Saidazim — 3/10 */}
      <Section title="Pagination" student="Saidazim">
        <Pagination />
      </Section>

      {/* Zafar — 3/10 */}
      <Section title="SellerCard" student="Zafar">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SellerCard />
          <SellerCard />
          <SellerCard />
        </div>
      </Section>

      {/* Akbar — 2/10 */}
      <Section title="StaticInfo" student="Akbar">
        <StaticInfo />
      </Section>
    </div>
  )
}

export default StudentWorksGallery
