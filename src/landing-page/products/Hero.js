import React from 'react';
function Hero() {
    return ( 
        <div className='container border-bottom mb-5'>
            <div className='row mt-5'>
                <div className='col text-center mb-5'>
                    <h1>Zerodha Products</h1>
                    <h3 className='text-muted mt-3 mb-3 '>Sleek, modern, and intuitive trading platforms</h3>
                    <h5 className='text-muted mb-5'>Check out our <a style={{textDecoration:"none"}} href='#'>investment offerings →</a></h5>
                    
                </div>
            </div>
        </div>
     );
}

export default Hero;