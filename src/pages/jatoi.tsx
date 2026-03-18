import { useAtom } from 'jotai'
import React, { useState } from 'react'
import Button from '@mui/material/Button';
import {addUser, changeStatus, deleteUser, editUser, loadableAtom, searchAtom, selectAtom } from './todo'
import TextField from '@mui/material/TextField';
import Modal from '@mui/material/Modal';
import { useFormik } from 'formik';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Switch from '@mui/material/Switch';
const Jatoi = () => {
  let [searc,setSearch] = useAtom(searchAtom)
  let [select,setSelect] = useAtom(selectAtom)
  let [idx,setIdx] = useState("")

  const {handleSubmit,handleChange,values,resetForm,setFieldValue} = useFormik({
    initialValues:{
      name:"",
      age:0,
      img:""
    },
onSubmit: (values) => {
  if (idx) {
    editUsers({ ...values, id: idx.id });
  } else {
    addUsers(values);
  }
  resetForm();
  setIdx(null);
  handleClose();
  setOpen(false);
}
  })
  const handleEdit = (el) => {
  setIdx(el);
  setFieldValue("name", el.name);
  setFieldValue("age", el.age);
  setFieldValue("img", el.img);
  setOpen(true);
};
const [, editUsers] = useAtom(editUser);

  const [infoOpen, setInfoOpen] = useState(false);
const [selectedUser, setSelectedUser] = useState(null);
  const [, addUsers] = useAtom(addUser)
    const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [, changeStatusUser] = useAtom(changeStatus);
  const [value ] = useAtom(loadableAtom)
  const [,deleteUsers]=useAtom(deleteUser)
  return (
  <div className='max-w-6xl mx-auto py-10'>
    <div className='flex items-center gap-3'>
      <Button onClick={handleOpen} variant='outlined' color='primary'>Add New User +</Button>

  <TextField value={searc} onChange={(e)=>setSearch(e.target.value)} label="Search" />
      <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    value={select}
    onChange={(e)=>setSelect(e.target.value)}
  >
    <MenuItem value="">all</MenuItem>
    <MenuItem value="true">active</MenuItem>
    <MenuItem value="false">inactive</MenuItem>
  </Select>
    </div>
  <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
    {value?.data?.map((el) => (
      <div
        key={el.id}
        className='bg-white p-6 rounded-2xl shadow-2xl hover:shadow-2xl transition duration-300 text-center'
      >
        <img
          className='w-28 h-28 mx-auto rounded-full object-cover border-4 border-gray-200'
          src={el.img}
          alt=''
        />

        <h1 className='text-xl font-semibold mt-4'>{el.name}</h1>

        <p className='text-gray-600 mt-1'>
          <b>Age:</b> {el.age}
        </p>

        <span
          className={`block mt-2 font-medium ${
            el.status ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {el.status ? 'Active' : 'Inactive'}
        </span> <br />
         <div className='flex gap-5 justify-center'>
        <Button onClick={()=>deleteUsers(el.id)} variant='outlined' color='error'>
          Delete
        </Button>
      <Button
  onClick={() => {
    setSelectedUser(el);
    setInfoOpen(true);
  }}
  variant='outlined'
  color='info'
>
  info
</Button>
   <Button onClick={()=>handleEdit(el)} variant='outlined' color='inherit'>
          edit
        </Button>
        <Switch
        checked={el.status}
  onClick={() => changeStatusUser(el)}
/>


        </div>
      </div>
    ))}
  </div>


 <Modal open={open} onClose={handleClose}>
  <div className="bg-white p-6 rounded-xl w-[400px] mx-auto mt-40 outline-none">
    <form onSubmit={handleSubmit}>

<TextField fullWidth label="Img" name="img" onChange={handleChange} value={values.img} /> <br /><br />
<TextField fullWidth label="Name" name="name" onChange={handleChange} value={values.name} /><br /><br />
<TextField fullWidth label="Age" name="age" onChange={handleChange} value={values.age} /><br /><br /><br />
    <Button variant='outlined' color='primary' fullWidth type='submit'>Save</Button>

    </form>
  </div>
</Modal>

<Modal open={infoOpen} onClose={() => setInfoOpen(false)}>
  <div className="bg-white p-6 rounded-xl w-[400px] mx-auto mt-40 outline-none text-center">
    <img src={selectedUser?.img} className="w-24 h-24 mx-auto rounded-full" />
    <h2>{selectedUser?.name}</h2>
    <p>Age: {selectedUser?.age}</p>
    <p>{selectedUser?.status ? "Active" : "Inactive"}</p> <br /><br />
  </div>
</Modal>
</div>
  )
}

export default Jatoi
