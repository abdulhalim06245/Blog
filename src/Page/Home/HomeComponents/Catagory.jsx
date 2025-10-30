import React from 'react';

const Catagory = ({catagories, handleCatagoryId}) => {
    return (
        <div className='flex flex-wrap gap-3'>
            {
                catagories.map(catagory=>(
                    <div className='border border-gray-300 px-4 py-2 rounded-md'>
                        <p onClick={()=>handleCatagoryId(catagory.id)} className='cursor-pointer'>{catagory.name}</p>
                    </div>
                ))
            }
        </div>
    );
};

export default Catagory;