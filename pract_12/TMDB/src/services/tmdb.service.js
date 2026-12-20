const url = 'https://api.themoviedb.org/3'

export const imgUrl = 'https://image.tmdb.org/t/p/w500'
export const bigImgUrl = 'https://image.tmdb.org/t/p/w1280'
export const smallImgUrl = 'https://image.tmdb.org/t/p/w185'

const request = async (path, token = localStorage.getItem('token')) => {
  const response = await fetch(`${url}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!response.ok) {
    throw new Error(response.status)
  }

  return response.json()
}

export const checkToken = (token) => request('/authentication', token)

export const getGenres = async () => {
  const data = await request('/genre/movie/list')
  return data.genres
}

export const getMovies = async (query, genre, year, rating, sort, page) => {
  const params = new URLSearchParams()
  params.set('page', page)
  params.set('sort_by', sort)

  if (genre) params.set('with_genres', genre)
  if (year) params.set('primary_release_year', year)
  if (rating) params.set('vote_average.gte', rating)

  if (query) {
    const data = await request(`/search/keyword?${new URLSearchParams({ query })}`)

    if (data.results.length == 0) {
      return { results: [], total_results: 0, total_pages: 0 }
    }

    params.set('with_keywords', data.results.slice(0, 5).map(el => el.id).join('|'))
  }

  return request(`/discover/movie?${params}`)
}

export const getMovie = (id) => request(`/movie/${id}`)

export const getCast = async (id) => {
  const data = await request(`/movie/${id}/credits`)
  return data.cast
}

export const getVideos = async (id) => {
  const data = await request(`/movie/${id}/videos`)
  return data.results
}

export const getPopular = async () => {
  const data = await request('/movie/popular')
  return data.results
}
