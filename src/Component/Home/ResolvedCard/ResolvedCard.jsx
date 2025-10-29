import React from 'react';

const ResolvedCard = ({resolved}) => {
    return (
          <div className='bg-[#E0E7FF] shadow-xl  w-full h-[50px] mb-2 px-2 rounded-md border border-gray-100 text-center flex justify-center items-center'>
            <h1 className='text-lg '>{resolved.title}</h1>
        </div>
    );
};

export default ResolvedCard;