import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/common/Navbar'
import ToastHost from './components/common/ToastHost'
import ScrollToTop from './components/common/ScrollToTop'
import QuickPreviewModal from './components/common/QuickPreviewModal'
import Home from './pages/Home/HomePage'
import Anime from './pages/Anime/AnimePage'
import Manga from './pages/Manga/MangaPage'
import Movies from './pages/Movies/MoviesPage'
import Search from './pages/Search/SearchPage'
import Bookmarks from './pages/Bookmarks/BookmarksPage'
import Detail from './pages/Detail/DetailPage'
import NotFound from './pages/NotFound/NotFoundPage'

const App = () => {
  return (
    <BrowserRouter>
      <div className="app-bg min-vh-100">
        <Navbar />
        <ToastHost />
        <ScrollToTop />
        <QuickPreviewModal />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anime" element={<Anime />} />
          <Route path="/manga" element={<Manga />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/search" element={<Search />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
          <Route path="/detail/:type/:id" element={<Detail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App