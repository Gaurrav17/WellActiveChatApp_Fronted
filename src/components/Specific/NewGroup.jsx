import { useInputValidation } from '6pp';
import { Button, Dialog, DialogTitle, List, Stack, TextField, Typography } from '@mui/material';
import React, { useState } from 'react';
import { sampleUsers } from '../../constant/SampleData';
import UserItem from '../Shared/UserItem';
const NewGroup = () => {

  

  
  const groupName = useInputValidation("");

  

  const [members, setMembers] = useState(sampleUsers);
  const [selctedMembers, setSelctedMembers] = useState([]);

  const SelectMemberHandler = (id) =>{
    setSelctedMembers((prev) => prev.includes(id)? prev.filter ((currentElement) =>
    currentElement!== id)
    :[...prev, id]) 
  }


  const submitHandler = (id) =>{
    
   }

   const  closeHandler = () =>{
    
   }

  console.log(selctedMembers);
  return (
    <Dialog open onClose={closeHandler}>
    <Stack sx={{
      xs: "1rem",
      sm: "3rem",
    }}
    padding={"25px"}
    spacing={"3rem"}>
      <DialogTitle textAlign={"center"} variant=''>New Group</DialogTitle>
      <TextField label="GroupName" value={groupName.value} onChange={groupName.changeHandler}/>
      <Typography variant='body1'>Members</Typography>
      <Stack>
      <List>
       {
        members.map((i) => (    
          <UserItem 
          user = {i} 
          key = {i._id}
          handler = {SelectMemberHandler}
          isAdded = {selctedMembers.includes(i._id)}
         />
        ))
       }

    </List> 
      </Stack>
   <Stack direction={"row"}  width={"25rem"} justifyContent={"space-between"}>
    <Button variant='outlined' color='error'size='large'>Cancel</Button>
    <Button variant='contained' size='large' onClick={submitHandler}>Create</Button>
   </Stack>
    </Stack>
   </Dialog>
  );
}

export default NewGroup