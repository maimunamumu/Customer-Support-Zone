import React, { useEffect, useState } from 'react';
import NavBar from '../SharedFolder/NavBar';
import Footer from '../SharedFolder/Footer';
import Hero from './Hero';
import TasksCards from './TaskCards/TasksCards';
import Cards from './Cards/Cards';
import Resolved from './Resolved/Resolved';
import { toast } from 'react-toastify';



const Home = () => {

    
    const [tickets,setTickets]=useState([]);
    const[card,setCard]=useState([]);
    const[resolvedCard,setResolvedCard]=useState([])
    useEffect(()=>{
        fetch("tickets.json")
        .then(res=>res.json())
        .then(data=>setTickets(data)
        )
    },[]);

 
const removeTicket=(p)=>{
    toast("complete")
  const filterData=card.filter(ply=>(ply.id) !==p.id);

setCard(filterData)
}
  
    return (
        <div >
           <NavBar></NavBar> 
           <Hero card={card} resolvedCard={resolvedCard}></Hero>

           <div className='mx-auto container px-12 mt-6 grid grid-cols-12 gap-4'>
            <div className='border col-span-9'><Cards tickets={tickets}  card={card} setCard={setCard} resolvedCard={resolvedCard} setResolvedCard={setResolvedCard}></Cards></div>
            <div className='border col-span-3 '>
                <TasksCards removeTicket={removeTicket}  resolvedCard={resolvedCard} setResolvedCard={setResolvedCard} card={card} setCard={setCard}></TasksCards>

                <Resolved resolvedCard={resolvedCard}></Resolved>
                
                </div>
           </div>
           {/* <Footer></Footer> */}
        </div>
    );
};

export default Home;