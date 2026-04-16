import JikanPage from '../../components/common/JikanPage'
import { getTrendingManga, getMangaByGenre, getMangaGenres } from '../../services/jikanApi'
import { MEDIA_TYPES } from '../../constants'
import { FALLBACK_MANGA } from '../../constants/fallbackJikan'

const Manga = () => (
  <JikanPage
    title="Manga Library"
    subtitle="Track trending series and discover by genre."
    mediaType={MEDIA_TYPES.MANGA}
    fetchDefault={getTrendingManga}
    fetchByGenre={getMangaByGenre}
    fetchGenres={getMangaGenres}
    fallback={FALLBACK_MANGA}
  />
)

export default Manga