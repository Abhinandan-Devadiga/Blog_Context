import React from 'react'
import Header from '../components/Header'
import Pagination from '../components/Pagination'
import Blogs from "../components/Blogs"
import { useNavigate } from 'react-router-dom'

const CategoryPage = ({category}) => {

  const navigate = useNavigate();

  return (
    <div >
      <Header/>
      <div className='w-11/12 max-w-[650px] flex  flex-col mx-auto mt-[100px] gap-y-5'>
        <div>
          <button className='border-2 px-4 py-1 rounded-md'
          onClick={() => navigate(-1)}>
          Back
          </button>
        </div>
        <h2 className='font-bold'>
          Blogs on <span className='font-bold'>{category}</span>
        </h2>
      </div>
      <div>
        <Blogs/>
        <Pagination/>
      </div>
    </div>
  )
}

export default CategoryPage;
