import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const PricingFeature = ({feature}) => {
    return (
        
            <p className='flex gap-2 py-2 text-2xl'><CircleCheckBig></CircleCheckBig>{feature}</p>
            
       
    );
};

export default PricingFeature;