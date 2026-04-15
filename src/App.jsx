import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/common/Navbar'
import ToastHost from './components/common/ToastHost'
import Home from './pages/Home/HomePage'
import Anime from './pages/Anime/AnimePage'
import Manga from './pages/Manga/MangaPage'
import Movies from './pages/Movies/MoviesPage'
import Search from './pages/Search/SearchPage'
import Bookmarks from './pages/Bookmarks/BookmarksPage'
import Detail from './pages/Detail/DetailPage'

const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen text-slate-100 bg-slate-950 bg-[radial-gradient(1200px_500px_at_20%_-5%,rgba(45,212,191,0.22),transparent_60%),radial-gradient(900px_460px_at_90%_-10%,rgba(251,146,60,0.2),transparent_55%)]">
        <Navbar />
        <ToastHost />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anime" element={<Anime />} />
          <Route path="/manga" element={<Manga />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/search" element={<Search />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
          <Route path="/detail/:type/:id" element={<Detail />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App