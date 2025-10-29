import React from 'react';
import Card from '../Card/Card';

const Cards = ({tickets,handleClick,card,setCard}) => {
    console.log(tickets);
    
    return (
        <div className='p-4'>
            <h1 className='text-2xl font-semibold'>Customer Tickets</h1>
         <div className='mt-3  grid grid-cols-2 gap-3'>
              {
            tickets.map(ticket=> <Card   card={card} setCard={setCard} ticket={ticket} handleClick={handleClick} ></Card>)
           }
         </div>
        </div>
    );
};

export default Cards;