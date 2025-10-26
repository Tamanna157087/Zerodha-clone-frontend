import React from 'react';
function Universe() {
    return ( 
        <div className='container'>
            <div className='row text-center'>
                <p className='fs-3 mb-5'>Want to know more about our technology stack? Check out the <a href='#'>Zerodha.tech</a> blog.</p>
                    <h1 className='mt-5 mb-4'>The Zerodha Universe</h1>
                    <p className='fs-5'>Extend your trading and investment experience even further with our partner platforms</p>
                <div className='col-4 p-5'>
                    <img src='/media/images/smallcaseLogo.png'/>
                    <p className='text-small text-muted'>Thematic investment problem</p>
                </div>
                <div className='col-4 p-5'>
                     <img style={{width:"40%"}} src='/media/images/streakLogo.png'/>
                    <p className='text-small text-muted'>Algo & strategy problem</p>
                </div>
                <div className='col-4 p-5'>
                     <img style={{width:"80%"}} src='/media/images/sensibullLogo.svg'/>
                    <p className='text-small text-muted'>Options trading platform</p>
                </div>
            </div>
            <div className='row text-center mt-5'>
             <div className='col-4 p-5'>
                    <img style={{width:"70%"}} src='/media/images/zerodhaFundhouse.png'/>
                    <p className='text-small text-muted'>Asset management</p>
                </div>
                <div className='col-4 p-5'>
                     <img style={{width:"70%"}} src='/media/images/goldenpiLogo.png'/>
                    <p className='text-small text-muted'>Bonds trading platform</p>
                </div>
                <div className='col-4 p-5'>
                     <img style={{width:"70%"}} src='/media/images/dittoLogo.png'/>
                    <p className='text-small text-muted'>Insurance</p>
                </div>
                <div className='col-12 text-center mt-4'>
                <button className='btn btn-primary text-center' style={{width:"20%"}}>Signup for free</button>
            </div>
            </div>

        </div>
     );
}

export default Universe;