export const TMDB_BASE_URL = 'https://api.themoviedb.org/3'
export const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'
export const TMDB_BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/original'
export const JIKAN_BASE_URL = import.meta.env.DEV
  ? '/jikan'
  : 'https://api.jikan.moe/v4'

export const MEDIA_TYPES = {
  ANIME: 'anime',
  MANGA: 'manga',
  MOVIE: 'movie',
  TV: 'tv',
}

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Anime', path: '/anime' },
  { name: 'Manga', path: '/manga' },
  { name: 'Movies', path: '/movies' },
  { name: 'Bookmarks', path: '/bookmarks' },
]

// Shared tab button Tailwind classes
export const TAB_BASE = 'rounded-full border border-slate-300/20 bg-slate-900/70 px-4 py-1.5 text-sm font-semibold text-slate-300 transition hover:-translate-y-0.5 hover:border-slate-300/40 hover:text-white'
export const TAB_ACTIVE = 'border-transparent bg-linear-to-r from-teal-300 to-teal-200 text-slate-900'

// Shared media tab definitions (SearchPage, BookmarksPage)
export const MEDIA_TABS = [
  { label: '🎌 Anime', value: MEDIA_TYPES.ANIME },
  { label: '📚 Manga', value: MEDIA_TYPES.MANGA },
  { label: '🎬 Movies', value: MEDIA_TYPES.MOVIE },
  { label: '📺 TV Shows', value: MEDIA_TYPES.TV },
]