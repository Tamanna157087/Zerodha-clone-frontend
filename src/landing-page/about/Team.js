import React from 'react';
function Team() {
    return ( 
        <div className='container'>
            <div className='row border-top p-5 mt-5'>
                <h1 className='text-center mt-5'>People</h1>
                <div className='col-6 text-center text-muted p-3'>
                    <img src='/media/images/nithinKamath.jpg'style={{borderRadius:"50%",width:"50%"}}/>
                    <h4 className='mt-5'>Nithin Kamath</h4>
                    <h5>Founder, CEO</h5>
                </div>
                <div className='col-6 p-5'> 
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>

<p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).
</p>
<p>Playing basketball is his zen.</p>

<p>Connect on<a style={{textDecoration:"none"}}href='#'> Homepage</a> / <a style={{textDecoration:"none"}} href='#'> TradingQnA</a> / <a style={{textDecoration:"none"}} href='#'> Twitter</a></p>
                </div>
            </div>
        </div>
     );
}

export default Team;