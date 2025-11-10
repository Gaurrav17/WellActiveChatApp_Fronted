import { Avatar,  Stack, Typography } from '@mui/material';
import React from 'react';
import  {Face as FaceIcon, AlternateEmail , CalendarMonth as CalendraIcon}   from '@mui/icons-material';
import moment from "moment";

function Profile({user}) {
  return (

     <Stack spacing={"2rem"} direction={"column"} alignItems={"center"}> 
     <Avatar
     src={user?.avatar?.url}
       sx={{
           width: "200px",
           height: "200px",
           objectFit: "contain",
           marginBottom: "1rem",
           border: "5px solid white",
       }} />
    <ProfileCard heading = {"Bio"} text = {user?.bio}/> 
    <ProfileCard heading = {"Username"} text = {user?.username} Icon ={<AlternateEmail/>}/> 
    <ProfileCard heading = {"name"} text = {user?.name}  Icon ={<FaceIcon />}/> 
    <ProfileCard heading = {"Joined"} text = {moment(user?.createdAt).fromNow()}  Icon ={<CalendraIcon />}/> 
    </Stack>
  );   
}


 const ProfileCard = ({text, Icon, heading}) => (
     <Stack direction={"row"} alignItems={"center"} spacing={"1rem"} color={"white"} textAlign={"center"}>
      
      
       {Icon && Icon}   
   <Stack>

        <Typography variant="body1">
            {text}
        </Typography>
         <Typography variant="caption" color={"grey"}>
            {heading}
        </Typography> 
    </Stack> 



     </Stack>


 );
   
 

export default Profile