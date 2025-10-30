import React, { useEffect, useState } from 'react';
import Catagory from './HomeComponents/Catagory';
import Blogs from './HomeComponents/Blogs';
import CatagoryBlog from './HomeComponents/CatagoryBlog';


const Home = () => {
 const [blogs, setBlogs] = useState([])
 const [catagories, setCatagories] = useState([])
 const [catagoryId, setCatagoryId] = useState()

 useEffect(()=>{
    fetch("blog.json")
    .then(res => res.json())
    .then(data => setBlogs(data))
 },[])

 
 useEffect(()=>{
    fetch("catagory.json")
    .then(res => res.json())
    .then(data=> setCatagories(data))
 },[])

 const handleCatagoryId = (id) => {
        setCatagoryId(id)
 }
    return (
        <div className='container mx-auto lg:px-24 px-4 pt-12'>
            <div className=' grid grid-cols-1 lg:grid-cols-12  gap-4'>
                <div className='col-span-8 lg:order-1 order-2'>
                    <Blogs blogs={blogs}></Blogs>
                </div>
                <div className='col-span-4 lg:order-2 order-1 w-96 lg:w-auto'>
                    <Catagory catagories={catagories} handleCatagoryId={handleCatagoryId}></Catagory>
                    <CatagoryBlog catagoryId={catagoryId} blogs={blogs}></CatagoryBlog>
                </div>
            </div>
        </div>
    );
};

export default Home;