import React from 'react';
import Header from './Header';
import Title from '../Shared/Title';
import { Drawer, Grid, Skeleton } from '@mui/material';
import ChatList from '../Specific/ChatList';
//import { sampleChats } from '../../constant/SampleData';
import { useParams } from 'react-router-dom';
import Profile from '../Specific/Profile';
import { useMyChatsQuery } from '../../redux/api/api.js';
import { useDispatch, useSelector } from 'react-redux';
import { setIsMobile } from '../../redux/reducers/misc.js';
import { useErrors } from '../../hooks/hook.jsx';
import { getSocket } from '../../utils/socket.jsx';

const AppLayout = () => (WrappedComponent) => {  
  return (props) =>{ 
      const params = useParams();
      const chatId = params.chatID;

      const dispatch = useDispatch();
 
      

      const { isMobile} = useSelector((state)=> state.misc);
     
      const { user } = useSelector((state)=> state.auth);

    
      const {isLoading, data, isError, error, refetch} = useMyChatsQuery("");


      const socket = getSocket();
      //console.log("Your Value is", socket.id);
     

     useErrors([{isError, error}]);

    const handleDeleteChat = (e, _id, groupChat) =>{
        e.preventDefault();
        console.log("Delete Chat", _id, groupChat);
    }
    
    const handleMobileClose = () => dispatch(setIsMobile(false));
    
    return (
        <>
        <Title />
         <Header /> 

        {

          isLoading? <Skeleton /> : (
            <Drawer open = {isMobile} onClose={handleMobileClose}> 
             <ChatList w= "70vw" chats={data?.chats}  chatId = {chatId}
            handleDeleteChat={handleDeleteChat}           
            />
            </Drawer>
          )
        }


        <Grid container height={"calc(100vh-4rem)"}>
        <Grid item sm={4} md={3}  sx={{
            display:{xs: "none", sm: "block"}
        }} height={"100%"}>
          {

           isLoading? (<Skeleton />) : (<ChatList chats={data?.chats}  chatId = {chatId}
            handleDeleteChat={handleDeleteChat}  
            /> )


          }

      
        </Grid>
        <Grid item xs={12} sm={8} md={5} lg={6} height={"100vh"} >
        <WrappedComponent {...props} chatId = {chatId}
         user = {user} />
        </Grid>
        <Grid item  md={4} lg={3} height={"90vh"} sx={{ 
            display:{xs: "none", md: "block"},
            padding: "2rem",
            bgcolor: "rgba(0, 0, 0, 0.85)"
        }}>
       <Profile user = {user}/>
        </Grid>
            
        </Grid>
        <div>Footer</div>
        </>
        );
       
  };
};

export default AppLayout