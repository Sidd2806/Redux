import axios from "axios";
import { getproducts } from "../reducers/ProductReducer";


export const asyncgetproducts= ()=> async(dispatch,getState)=>{
    console.log(getState())
    try{
        const response=await axios.get("https://fakestoreapi.com/products")
        // here we have data of prodicts that is syncronous
        dispatch(getproducts(response.data))
    }
    catch(e){
        console.log(e)
    }
}