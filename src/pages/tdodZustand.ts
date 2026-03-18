import { data } from 'react-router-dom';
import axios from "axios";
let url ="https://696620f9f6de16bde44c4f76.mockapi.io/users"

import { create } from "zustand";
 export const todoZustand = create((set,get)=>({
    data:[],
    get:async()=>{
        const {data} = await axios.get(url)
       set({data})
    } ,
    deleteTodo:async(id:number)=>{
try {
    await axios.delete(`${url}/${id}`)
    get().get()
} catch (error) {
    
}
},
addTodo:async(user:any)=>{
    try {
        await axios.post(url,user)
        get().get()
    } catch (error) {
        
    }
},
editTodo:async(id:number,user:any)=>{
    try {
        await axios.put(`${url}/${id}`,user)
        get().get()
    } catch (error) {
        
    }
},
searchTodo:async(name)=>{
try {
    const {data} = await axios.get(`${url}?name=${name}`)
   set({data})
} catch (error) {
    
}
},
filterTodo:async(value)=>{
try {
    const {data} = await axios.get(`${url}?status=${value}`)
  set({data})
} catch (error) {
    
}
},
checkTodo:async(user:any)=>{
    try {
        await axios.put(`${url}/${user.id}`,{
        ...user,status:!user.status
        })
        get().get()
    } catch (error) {
        
    }
},

 }))