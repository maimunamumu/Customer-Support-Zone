import React from 'react';

const Card = ({ticket,card,setCard}) => {
      const handleClick=()=>{
         setCard([...card,ticket]);
        }
   
    return (
        <div onClick={handleClick} className=' px-3 py-2 bg-gray-100 rounded-md'>
          <div className='flex justify-between'>
             <h2 className='text-[18px] font-medium'>{ticket.title}</h2>
             <button className='py-0.1 rounded-full px-3 text-center bg-[#b9f8cf]'>{ticket.status}</button>
          </div>
          <p className='text-lg mt-1 text-gray-600'>{ticket.description}</p>
          <div className='flex justify-between mt-2'>
            <p className='text-red-500'>{ticket.priority}</p>
           <div className='flex gap-3 items-center'>
             <p className='text-xs text-gray-500'>{ticket.customer}</p>
             <p className='text-[14px] font-semibold'>{ticket.createdAt}</p>
           </div>
          </div>
        </div>
    );
};

export default Card;