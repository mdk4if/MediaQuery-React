import { useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'

const CollectionPage = () => {
  const collection = useSelector(state => state.collection.items)
  return (
    <div className='flex flex-wrap justify-start gap-5 w-full h-full overflow-auto'>
      {
        collection.map((item,idx) => {
          return <div key={idx}>
            <CollectionCard item={item}/>
          </div>
        })
      }
    </div>
  )
}

export default CollectionPage