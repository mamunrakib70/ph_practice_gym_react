import React from 'react';
import PricingFeature from './PricingFeature';

const PricingCard = ({pricing}) => {
    console.log(pricing)
    const {name,price,features}=pricing;
    return (
        <div className='border bg-amber-200 rounded-3xl my-3 py-2 px-3 text-black font-bold'>
            {/* card header */}

            <div >
                <h1 className='text-5xl py-2'>{name}</h1>
                <h4 className='text-3xl py-2'>{price}</h4>
            </div>
            {/* card body */}
            <div className='bg-amber-400 p-4 rounded-2xl my-2'>
                <p className='text-xl py-2'>{pricing.description}</p>
                {
                    features.map((feature,index)=> <PricingFeature feature={feature}
                    key={index}></PricingFeature>)
                }
            </div>

            
        </div>
    );
};

export default PricingCard;