import React, { useContext, useEffect } from 'react'
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import Header from '../components/Header';
import BlogDetails from '../components/BlogDetails';

const BlogPage = () => {
  const newBaseUrl = "https://codehelp-apis.vercel.app/api/";
  const [blog, setBlog] = useState(null);
  const [relatedblog, setRelatedblog] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();
  const {loading, setLoading} = useContext(AppContext);
  const blogId = location.pathname.split("/").at(-1);

 async function fetchRelatedBlogs() {
    setLoading(true);
    let url = `${newBaseUrl}get-blog?blogId=${blogId}`;
    try{
      const res = await fetch(url);
      const data = await res.json();

      setBlog(data.blog);
      setRelatedblog(data.relatedBlogs);
    }
    catch(error){
         console.log("Error ...");
         setBlog(null);
         setRelatedblog([]);
    }
    setLoading(false);
  }

  useEffect( ()=> {
    if(blogId) {
      fetchRelatedBlogs();
    }
  }, [location.pathname]);

  return (
    <div>
      <Header/>
      <div className='w-11/12 max-w-[650px] flex  flex-col mx-auto mt-[100px]'>
        <button className='border-2 rounded-md px-4 py-1'
        onClick={() => navigate(-1)}>
          Back
        </button>
      </div>
      {
        loading ? (
          <div>
          <p>Loading..</p>
          </div>) :
          blog ? (
            <div>
              <BlogDetails post={blog}/>
              <h2>Related Blogs</h2>
              {relatedblog.map( (post) => (
                  <div key={post.id}>
                    <BlogDetails post={post}/>
                  </div>
               ))
              }
            </div>
          ) : 
          (
            <div>
              <p>No Blog Found</p>
            </div>
          ) 
      }
    </div>
  )
}

export default BlogPage;
