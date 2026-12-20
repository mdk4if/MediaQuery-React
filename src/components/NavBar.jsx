import { Link } from 'react-router-dom'

const NavBar = () => {
    return (
        <div className='text-center bg-blue-900 text-2xl font-semibold flex justify-between items-center'>Media Search
            <div className='flex gap-5 items-center'>
                <Link className='bg-gray-900 px-4 py-2 m-1 rounded-2xl text-center active:scale-95' to={"/"}>Search</Link>
                <Link className='bg-gray-900 px-4 py-2 m-1 rounded-2xl text-center active:scale-95' to={"/collection"}>Collection</Link>
            </div>
        </div>
    )
}

export default NavBar