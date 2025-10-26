import React from 'react';

import Hero from './Hero';
import Leftsection from './Leftsection';
import Rightsection from './Rightsection';
import Universe from './Universe';
function Productspage() {
    return ( 
        <div>
        
        <Hero/>
        <Leftsection
        imageURL="/media/images/kite.png"
        productTitle="Kite"
        productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
        />
         <Rightsection 
          imageURL="/media/images/console.png"
          productTitle="Console"
        productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        productConnect="Learn more "
          />
         <Leftsection
        imageURL="/media/images/coin.png"
        productTitle="Coin"
        productDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
        />
         <Rightsection 
          imageURL="/media/images/kiteconnect.png"
          productTitle="Kite Connect API"
        productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        productConnect="Kite Connect "
          />
         <Leftsection
        imageURL="/media/images/varsity.png"
        productTitle="Varsity mobile"
        productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        learnMore=""
        googlePlay=""
        appStore=""
        />
        
        <Universe/>
    
</div>
     );
}

export default Productspage;