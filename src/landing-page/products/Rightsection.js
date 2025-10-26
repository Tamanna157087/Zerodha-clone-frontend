import React from 'react';
function Rightsection({imageURL,productTitle,productDescription,productConnect}) {
    return ( 
        <div className='container'>
            <div className='row'>
                <div className='col-6 p-5 mt-5 fs-5'>
                    <h1>{productTitle}</h1>
                    <p>{productDescription}</p>
                    <a className='text-decoration-none' href={productConnect}>{productConnect}</a>
                </div>
                <div className='col-6'>
                    <img className='mt-3' src={imageURL}/>
                </div>
            </div>
        </div>
     );
}

export default Rightsection;