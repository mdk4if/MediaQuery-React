
import { useDispatch, useSelector } from 'react-redux'
import { fetchUnsplash, fetchVideos, fetchGifs } from '../api/mediaApi'
import { setLoading, setError, setResults } from '../redux/features/searchSlice'
import { useEffect } from 'react'
import ResultCard from './ResultCard'

const ResultGrid = () => {
    const { query, activeTab, results, loading, error } = useSelector(
    (store) => store.search
)

    const dispatch = useDispatch()

    useEffect(() => {
        if (!query) return 
        const getData = async () => {
            try {
                dispatch(setLoading())

                let data = []

                if (activeTab === "photos") {
                    let response = await fetchUnsplash(query)

                    data = response.results.map((item) => ({
                        id: item.id,
                        type: "photo",
                        title: item.alt_description,
                        thumbnail: item.urls.small,
                        src: item.urls.full,
                    }))
                }

                if (activeTab === "videos") {
                    let response = await fetchVideos(query)

                    data = response.hits.map((item) => ({
                        id: item.id,
                        type: "video",
                        title: item.name,
                        thumbnail: item.userImageURL,
                        src: item.videos.large.url
                    }))
                }

                if (activeTab === "gif") {
                    let response = await fetchGifs(query)

                    data = response.data.map((item) => ({
                        id: item.id,
                        type: "gif",
                        title: item.title,
                        thumbnail: item.images["480w_still"].url,
                        src: item.images.downsized_large.url
                    }))
                }

                dispatch(setResults(data))

            } catch (err) {
                dispatch(setError(err.message))
            }
        }

        getData()

    }, [query, activeTab, dispatch])

    if(error) return <h1>Error</h1>
    if (loading) return <h1>Loading....</h1>

    return (
        <div className='flex flex-wrap justify-center gap-5 w-full h-full overflow-auto'>
            {results.map((item,idx) => {
                return <div key={idx}>
                    <ResultCard item={item}/>
                </div>
            })}
        </div>
    )
}

export default ResultGrid
