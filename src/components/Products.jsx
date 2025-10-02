import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { asyncgetproducts } from '../store/actions/ProductAction'


const Products = () => {
const {products} = useSelector((state)=>state.ProductReducer)
console.log(products)

    const dispatch=useDispatch()
    useEffect(()=>{
        // dispatch(getproducts());
        dispatch(asyncgetproducts())
    },[])
  return (
    <div className='m-auto container p-10 mt-5 bg-red-100'>
        <h1 className=' text-2xl font-bold text-red-900'>Products Lists:</h1>
      <ul className='mb-5'>
        {products && products.map((product,index) => {
          return (
            <li key={index}>
              <h1>
                {product.title}{" "}
                <span
                  onClick={() => DeleteHandler(index)}
                  className="text-red-600 font-black cursor-pointer"
                >
                  X
                </span>
              </h1>
            </li>
          );
        })}
      </ul>
    </div>
  )
}

export default Products
