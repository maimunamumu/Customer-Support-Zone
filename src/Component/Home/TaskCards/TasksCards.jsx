
import TaskCard from '../../TaskCard/TaskCard';

const TasksCards = ({card,resolvedCard, setResolvedCard,setCard,removeTicket}) => {

   
    
    
    
    return (
        <div className='px-2 py-2 border mb-4'>
          <h1 className=' text-2xl'>Task Status</h1>
          {
            card.length===0?(<div className='mt-3'>
    
        <div className='bg-base-100 shadow-xl flex items-center justify-center  w-full h-[80px] mb-2 px-2 rounded-md border border-gray-100'>
            <h1>Select Tasks</h1>
        </div>
</div>):( <div className='mt-3'>
          {
            card.map(car => <TaskCard removeTicket={removeTicket}  setCard={setCard} car={car} resolvedCard={resolvedCard} setResolvedCard={setResolvedCard}></TaskCard>)
          }
          </div>)
          }

         
        </div>
    );
};

export default TasksCards;