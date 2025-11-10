import {Dialog, DialogTitle, List, Stack, TextField } from '@mui/material';
import React, { useEffect, useState } from 'react'
import {useInputValidation} from "6pp"
import  {Search as SearchIcon} from "@mui/icons-material"
import UserItem from '../Shared/UserItem';
//import { sampleUsers } from '../../constant/SampleData';
import { useDispatch, useSelector } from 'react-redux';
import { setIsSearch } from '../../redux/reducers/misc';
import { useLazySearchUserQuery, useSendFriendRequestMutation } from '../../redux/api/api';
import toast from 'react-hot-toast';
import { useAsyncMutation } from '../../hooks/hook';




const Search =  () =>{ 




  const {  isSearch } = useSelector(state => state.misc);
  

  const [sendFriendRequest, isLoadingSendFriendRequest] = useAsyncMutation(useSendFriendRequestMutation);

   const search = useInputValidation("");

   const AddFriendHandler = async(id) =>{ 
       await sendFriendRequest("Sending friend request...", { userId: id})   
   }


  const [users, setUsers] = useState([]);

 


    const dispatch = useDispatch()
    const searchClosehandler = () =>{
    dispatch(setIsSearch(false))
}


const[searchUser] = useLazySearchUserQuery()


useEffect(() => {

  const timeOutId = setTimeout(() => {
    searchUser(search.value).then(({data})=> setUsers(data.users)).catch((e)=>console.log(e));
  }, 1000);

  return () => {
      clearTimeout(timeOutId);
  } 
  

}, [search.value]);

  return (
   <Dialog open = {isSearch}  onClose={searchClosehandler}>
     
     <Stack p={"2rem"} direction={"column"} width={"25rem"}>
         
    <DialogTitle textAlign={"center"}>Find People </DialogTitle>
    <TextField label="" 
     value={search.value}
     onChange={search.changeHandler} 
     variant='outlined'
     size='small'
     InputProps={{
      startAdornment:(
        <SearchIcon />
      )
     }}
    />

     <List>
       {
        users.map((i) => (    
          <UserItem 
          user = {i} 
          key = {i._id}
          handler = {AddFriendHandler}
          handlerIsLoading = {isLoadingSendFriendRequest}/>
        ))
       }

    </List> 

     </Stack>

   </Dialog>

  );
}

export default Search