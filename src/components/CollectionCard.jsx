import { useDispatch } from "react-redux";
import { removeCollection, removeToast } from "../redux/features/collectionSlice";

const CollectionCard = ({item}) => {
    const dispatch  = useDispatch()

    const removeFromCollection = (item) => {
        dispatch(removeCollection(item.id))
        dispatch(removeToast())
    }
  return (
    <div className='w-[20vw] h-60 rounded-2xl relative'>
        <a target='_blank' className='h-full' href={item.src}>
        {item.type === "photo"?<img  className='h-full w-full object-cover object-center rounded-2xl' src={item.src} alt="" />:""}
        {item.type === "video"?<video  className='h-full w-full object-cover object-center rounded-2xl' src={item.src} autoPlay loop muted></video>:""}
        {item.type === "gif"?<img  className='h-full w-full object-cover object-center rounded-2xl' src={item.src} alt="" />:""}
        </a>
        <div id='bottom' className='flex justify-between items-center absolute bottom-0 text-white w-full px-6 py-8 gap-2'>
            <h2 className='text-lg font-semibold capitalize h-15 overflow-hidden'>{item.title}</h2>
            <button 
            onClick={() => {
              removeFromCollection(item)
              
            }}
            className='bg-indigo-700 text-white rounded px-3 py-2 font-medium cursor-pointer active:scale-95'>
              Remove
              </button>
        </div>
    </div>
  )
}

export default CollectionCard