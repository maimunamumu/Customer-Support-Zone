import React from 'react';
import ResolvedCard from '../ResolvedCard/ResolvedCard';

const Resolved = ({resolvedCard}) => {
    return (
        <div className='px-2 py-2 border mt-6'>
           <h1 className='text-2xl'>Resolved Status</h1> 
         <div className='mt-3'>
              {
            resolvedCard.map(resolved=><ResolvedCard  resolved={resolved}></ResolvedCard>)
           }
         </div>
        </div>
    );
};

export default Resolved;