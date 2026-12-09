import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Listings from './pages/Listings'
import ListingDetail from './pages/ListingDetail'
import PostMaterial from './pages/PostMaterial'
import Profile from './pages/Profile'
import Login from './pages/Login'
import PostRequirement from './pages/PostRequirement'
import Requirements from './pages/Requirements'
import Pricing from './pages/Pricing'
import { About, Contact, Terms, Privacy } from './pages/StaticPages'

function App() {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-background">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/listings" element={<Listings />} />
              <Route path="/listing/:id" element={<ListingDetail />} />
              <Route path="/post" element={<PostMaterial />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/login" element={<Login />} />
              <Route path="/post-requirement" element={<PostRequirement />} />
              <Route path="/requirements" element={<Requirements />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  )
}

export default App
