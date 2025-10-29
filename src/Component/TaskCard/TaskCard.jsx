



const TaskCard = ({car,removeTicket,resolvedCard,setResolvedCard}) => {


     
    const handleRemove=()=>{
        setResolvedCard([...resolvedCard,car])
        removeTicket(car)
    }
    
    return (
        <div className='bg-base-100 shadow-xl  w-full h-[120px] mb-2 px-2 rounded-md border border-gray-100'>
            <h1 className='text-lg font-medium'>{car.title}</h1>
           <div className='flex justify-center items-center mt-4'>
             <button onClick={handleRemove} className='border px-2 w-full py-1 bg-[#02A53B] text-white rounded-md'>Complete </button>
           </div>
        </div>
    );
};

export default TaskCard;