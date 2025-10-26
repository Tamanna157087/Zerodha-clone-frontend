import React from 'react';

function Hero() {
  return (
    <div className="container p-5 mb-5 text-center">
      <div className="row ">
        <img src="/media/images/homeHero.png" alt="Hero" className='mb-5'/>
        <h1 className='mt-5'>Invest in everything</h1>
        <p>Online platform to invest in stocks,derivatives,mutual funds and more</p>
       
        <div className="col text-center">
           <button className="btn btn-primary p-2 fs-5 mb-5 "style={{width:"20%"}}>Signup now</button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
