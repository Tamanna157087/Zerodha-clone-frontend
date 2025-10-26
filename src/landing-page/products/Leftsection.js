import React from 'react';
function Leftsection({imageURL,productTitle,productDescription,tryDemo,learnMore,googlePlay,appStore}) {
    return ( 
       <div className='container'>
        <div className='row'>

            <div className='col-6 p-5'>
                <img src={imageURL}/>
            </div>
            <div className='col-6 p-5 mt-5 fs-5'>
                <h1>{productTitle}</h1>
                <p>{productDescription}</p>
                <div>
                    <a  className='text-decoration-none'href={tryDemo}>Try Demo</a>
                 <a className='text-decoration-none' style={{marginLeft:"50px"}} href={learnMore}>Learn More</a>
                </div>
                <div className='mt-3'> <a href={googlePlay}><img src='/media/images/googlePlayBadge.svg'/></a>
                   <a href={appStore}><img style={{marginLeft:"50px"}} src='/media/images/appstoreBadge.svg'/></a></div>
                 
            </div>
        </div>
       </div> 
     );
}

export default Leftsection;