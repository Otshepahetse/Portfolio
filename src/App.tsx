import './App.css'
import Profile from './components/ProfileMenu'
import Portfolio from './components/PortfolioContent'
import MobileProfile from './components/MobileProfile'

function App() {

  return (
   <div className="mx-auto grid max-w-6xl grid-cols-1 gap-0 px-4 pt-6 lg:grid-cols-[280px_1fr] lg:gap-12">

      {/* Desktop profile sidebar */}
      <div className="hidden lg:block">
        <Profile />
      </div>

      {/* Mobile profile */}
      <div className="lg:hidden">
        <MobileProfile />
      </div>

      {/* Portfolio content */}
      <Portfolio />

    </div>
  );
}

export default App
