import React from 'react';

const BlogCard = ({ blog }) => {
    return (
        <div className='mx-3 mb-6 '>
            <div className="card flex flex-col lg:flex-row items-center py-2 lg:py-0 card-side bg-base-100 shadow-sm">

                <img className='w-64 h-64 rounded-md content-center'
                    src={blog.image}
                    alt="Movie" />

                <div className='mx-4 my-4 flex flex-col justify-between lg:gap-4'>
                    <h2 className="card-title text-xl">{blog.title}</h2>
                    <div className='flex items-center gap-6'>
                        <p>{blog.author}</p>
                        <p>{blog.date}</p>
                    </div>
                    <p className='text-gray-500 '>{blog.short_description}</p>
                    <div className="flex items-center justify-between">
                        <div className='flex items-center gap-4 text-sm text-gray-500'>
                            <p>View: {blog.views}</p>
                            <p>Read-time: {blog.read_time}</p>
                        </div>
                        {/* You can open the modal using document.getElementById('ID').showModal() method */}
                        <button className="btn flex items-center justify-start gap-2 text-white py-2 px-4 bg-[#FB5875] font-normal rounded-md w-fit" onClick={() => document.getElementById(`modal_${blog.id}`).showModal()}>View More</button>
                        <dialog id={`modal_${blog.id}`} className="modal">
                            <div className="modal-box lg:max-w-6xl">

                                <form method="dialog">
                                    {/* if there is a button in form, it will close the modal */}
                                    <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                                </form>




                                <div>
                                    <div className="card card-side  shadow-sm">

                                        <img className='w-64 h-64 rounded-md content-center'
                                            src={blog.image}
                                            alt="Movie" />

                                        <div className='mx-4 my-4 space-y-4'>
                                            <h2 className="card-title text-xl">{blog.title}</h2>
                                            <div className='flex items-center gap-6'>
                                                <p>{blog.author}</p>
                                                <p>{blog.date}</p>
                                            </div>
                                            <p className='text-gray-500 '>{blog.long_description}</p>
                                            <div className="flex items-center justify-between">
                                                <div className='flex items-center gap-4 text-sm text-gray-500'>
                                                    <p>View: {blog.views}</p>
                                                    <p>Read-time: {blog.read_time}</p>
                                                </div>
                                                
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </dialog>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogCard;