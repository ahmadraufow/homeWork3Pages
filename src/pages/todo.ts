import {loadable} from "jotai/utils"
import axios from "axios"
import {atom} from "jotai" 
export let searchAtom = atom("")
export let selectAtom = atom("")
let url ="https://696620f9f6de16bde44c4f76.mockapi.io/users"
let trigger = atom(false)
export const GetDataAtom = atom(async(get)=>{
    get(trigger)
    const searchValue = get(searchAtom)
    const selectValue = get(selectAtom)
    try {
        const {data} = await axios.get(searchValue&&selectValue?`${url}?name=${searchValue} `:selectValue?`${url}?status=${selectValue}`:url)
        return data
    } catch (error) {
        
    }
})
export const deleteUser = atom(null,async(get,set,id:number)=>{
    try {
        await axios.delete(`${url}/${id}`)
      set(trigger , !get(trigger))
    } catch (error) {
        
    }
})



export const addUser = atom(null,async(get,set,user) =>{
try {
await axios.post(url, user)
set(trigger, !get(trigger))

} catch (error) {
    
}
}

)
export const editUser = atom(
  null,
  async (get, set, user) => {
    await axios.put(`${url}/${user.id}`, user);
    set(trigger, !get(trigger));
  }
);
export const changeStatus = atom(
  null,
  async (get, set, user) => {
    await axios.put(`${url}/${user.id}`, {
      ...user,
      status: !user.status,
    });
    set(trigger, !get(trigger));
  }
);

export const loadableAtom = loadable(GetDataAtom)