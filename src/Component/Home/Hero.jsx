import React from 'react';

const Hero = ({card,resolvedCard}) => {
   
    return (
        <div className='flex justify-center mx-auto container px-12 mt-4 gap-4 items-center'>
            {/* left-side */}
             <div className='w-[700px] h-[250px] border bg-[linear-gradient(125.07deg,#632ee3,#9f62f2_100%)] text-center  text-white font-semibold text-3xl flex flex-col justify-center items-center '>
              <h1>In-Progress</h1>
              <h1 >{card.length}</h1>
            </div>
          
           {/* right side */}
            <div className='w-[700px] h-[250px] border bg-[linear-gradient(90deg,#54cf68,#00827a)] text-center text-3xl text-white font-semibold flex flex-col justify-center items-center'>
                <h1>Resolved</h1>
            <h1 className=''>{resolvedCard.length}</h1>
           </div>
          
        </div>
    );
};

export default Hero;