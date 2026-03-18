import React, { useEffect, useState } from 'react'
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { todoZustand } from './tdodZustand';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import { useFormik } from 'formik';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Switch from '@mui/material/Switch';
const Zustand = () => {
 const { data,get ,deleteTodo,addTodo,searchTodo , editTodo,filterTodo,checkTodo} = todoZustand  ()
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [idx,setIdx]=useState(null)
  const [infoidx,setIdxinfo]=useState(null)
   const [openInfo, setOpenInfo] = React.useState(false);
const handleOpenI = () => setOpenInfo(true);
const handleCloseI = () => setOpenInfo(false);
   useEffect(() => {
    get();
  }, []);
  const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

     const {handleChange , handleSubmit ,resetForm ,setFieldValue ,values} = useFormik({
      initialValues:{
        name:"",
        age:0,
        img:"",
      },
      onSubmit:async(values)=>{
        if(idx){
await editTodo(idx,values)
        }
        else{

       await  addTodo(values)
        }
        handleClose();
        resetForm();
      }
     })
   

  return (
    
    
    <div className='max-w-6xl m-auto'> <br /><br />
    
    <div className=' flex gap-5'>
      <Button onClick={handleOpen} variant='outlined' color='primary'><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="M12 10.5v6m3-3H9m4.06-7.19-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
</svg>
</Button>
      <TextField onChange={(e)=>searchTodo(e.target.value)} label="Search"/>
        <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    label="Age"
    onChange={(e)=>filterTodo(e.target.value)}
  >
    <MenuItem value="true">Active</MenuItem>
    <MenuItem value="false">InActive</MenuItem>
  </Select>
    </div>
    <br /><br /><br />
      <div>

       <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead >
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell align="left">Name</TableCell>
            <TableCell align="left">Age</TableCell>
            <TableCell align="left">Status</TableCell>
            <TableCell align="left">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data?.map((el) => (
            <TableRow
            key={el.id}
            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="el">
                {el.id}
              </TableCell>
              <TableCell align="left"><div className='flex items-center gap-3'><img className='w-[60px] rounded-full h-[60px]' src={el.img} alt="" />
              <h1 className='w-[150px]'>{el.name}</h1>
              </div></TableCell>
              <TableCell align="left">{el.age}</TableCell>
              <TableCell align="left"><span className={`${el.status ?"text-green-700 p-3 rounded-full bg-lime-200" : "text-red-700 p-3 rounded-full bg- bg-red-200"}`}>{el.status ?"Active" : "InActive"}</span></TableCell>
              <TableCell align="left">
                <div className='flex items-center gap-3'>
                  <Button onClick={()=>deleteTodo(el.id)} color='error' variant='outlined'><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
  <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
</svg>
</Button>
<Button onClick={()=>{
  handleOpen()
  setIdx(el.id)
  setFieldValue("name",el.name)
  setFieldValue("img",el.img)
  setFieldValue("age",el.age)
}} variant='outlined' color='inherit'><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"> <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" /></svg>
</Button>
< Button onClick={()=>{
  setIdxinfo(el)
  setOpenInfo(true)
}} variant='outlined' color='info'><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Zm6-10.125a1.875 1.875 0 1 1-3.75 0 1.875 1.875 0 0 1 3.75 0Zm1.294 6.336a6.721 6.721 0 0 1-3.17.789 6.721 6.721 0 0 1-3.168-.789 3.376 3.376 0 0 1 6.338 0Z" /></svg>
</Button>
<Switch checked={el.status} onChange={()=>checkTodo(el)}/>

                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      
    </div>

    <Modal
  open={open}
  onClose={handleClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
>
  <Box sx={style}>
    <form onSubmit={handleSubmit} >
      <TextField value={values.img} onChange={handleChange} fullWidth name="img" label="Img"/><br /><br />
      <TextField value={values.name} onChange={handleChange} fullWidth name='name' label="Name"/><br /><br />
      <TextField value={values.age} onChange={handleChange} fullWidth name='age' label="Age"/><br /><br /><br />
      <Button type='submit' fullWidth color='primary' variant='outlined'>Save</Button>
    </form>
 
  </Box>
</Modal>
    <Modal
  open={openInfo}
  onClose={handleCloseI}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
>
  <Box sx={style}>
   <div className='flex flex-col justify-center gap-3'>     <img className='w-[300px] h-[300px]' src={infoidx?.img} alt="" />
   <h1 className='text-2xl'>Name : {infoidx?.name}</h1>
   <h1 className='text-2xl'>Age : {infoidx?.age}</h1> 
   <span className={`${infoidx?.status ?"text-green-700 p-3 text-center rounded-full bg-lime-200" : "text-red-700 p-3 text-center rounded-full bg- bg-red-200"}`}>Status : {infoidx?.status ?"Active" :"InActive"}</span> 
</div>

  </Box>
</Modal>
          </div>
  )
}

export default Zustand
