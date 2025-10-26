import React from 'react';
function Hero() {
    return ( 
        <section className='container' id="supportHero">
            <div className='row p-5 ' id='supportWrapper'>
                <h4>Support Portal</h4>
                <a href='#'>Track Tickets</a>
            </div>
             <div className='row p-5 '>
                  <div className='col-6 p-5 '>
                    <h1 className='fs-3'>Search for an answer or browse help topics to create a ticket</h1>
                    <input placeholder='Eg.how do i activate F&O,why is my order getting rejected'/><br/>
                    <a href='#'>Track account opening</a> 
                    <a href='#'>Track segment activation</a>  
                    <a href='#'> Intraday margins</a>
                    <a href='#'>Kite user manual</a> 
                    <a>Learn how to create a ticket</a> 
                  </div>
                <div className='col-6 p-5  fs-3'>
                    <h1>Featured</h1>
                </div>
            </div>
        </section>
     );
}

export default Hero;