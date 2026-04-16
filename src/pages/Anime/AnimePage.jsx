import JikanPage from '../../components/common/JikanPage'
import { getTrendingAnime, getAnimeByGenre, getAnimeGenres } from '../../services/jikanApi'
import { MEDIA_TYPES } from '../../constants'
import { FALLBACK_ANIME } from '../../constants/fallbackJikan'

const Anime = () => (
  <JikanPage
    title="Anime Explorer"
    subtitle="Seasonal picks and genre cuts from Jikan."
    mediaType={MEDIA_TYPES.ANIME}
    fetchDefault={getTrendingAnime}
    fetchByGenre={getAnimeByGenre}
    fetchGenres={getAnimeGenres}
    fallback={FALLBACK_ANIME}
  />
)

export default Anime