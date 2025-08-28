import React from 'react'
import Header from '../components/Header'
import Blogs from "../components/Blogs"
import Pagination from '../components/Pagination'
import { useLocation, useNavigate } from 'react-router-dom'


const TagPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const tag = location.pathname.split("/").at(-1);
    
  return (
    <div>
        <Header/>
        <div className='w-11/12 max-w-[650px] flex  flex-col mx-auto mt-[100px] gap-y-5'>
            <div>
                <button className='border-2 rounded-md px-4 py-1'
                onClick={() => navigate(-1)}>
                    Back
                </button>
            </div>
            <h2 className='font-bold'>
                Blogs Tagged <span className='text-blue-500 underline font-bold'>#{tag}</span>
            </h2>
        </div>
        <Blogs/>
        <Pagination/>
    </div>
  )
}

export default TagPage;
