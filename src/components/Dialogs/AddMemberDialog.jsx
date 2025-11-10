import React, { useState } from 'react'
import {Dialog, Stack, DialogTitle, Typography, Button} from "@mui/material"
import {sampleUsers} from "../../constant/SampleData"
import UserItem from '../Shared/UserItem'

const  AddMemberDialog = ({addMember, isLoadingAddMember, chatId}) => {
  
    const [members, setMembers] = useState(sampleUsers);
    const [selctedMembers, setSelctedMembers] = useState([]);

    const SelectMemberHandler = (id) =>{
        setSelctedMembers((prev) => prev.includes(id)? prev.filter ((currentElement) =>
        currentElement!== id)
        :[...prev, id]) 
      }


    
 
    const closeHandler = () =>{         
        setSelctedMembers([]);
        setMembers([]);
    }

    const addMemberSubmitHandler = () =>{
        closeHandler();
    }
    return (
       <Dialog open onClose={closeHandler}>
        <Stack p={"2rem"} width={"20rem"} spacing={"2rem"}>        
        <DialogTitle textAlign={"center"}>Add Member</DialogTitle>
        <Stack spacing={"1rem"}>
           {

           members.length>0 ? members.map(i=>(

                <UserItem key={i._id} user={i} handler={SelectMemberHandler}
                  isAdded={selctedMembers.includes(i._id)}
                />
            )) : <Typography textAlign={"center"}>No Friends</Typography> }
            
            </Stack>

         <Stack direction={"row"} alignItems={"center"} justifyContent={"space-evenly"}>

         <Button color='error' variant='outlined' size='small' onClick={closeHandler}>Cancel</Button>
          <Button variant='contained' disabled={isLoadingAddMember} size='small'  onClick={addMemberSubmitHandler}>Submit Changes</Button>

         </Stack>
          

            </Stack>
       
       </Dialog>
  )
}

export default AddMemberDialog