import { AppBar, Backdrop, Box, IconButton, Toolbar, Tooltip, Typography } from '@mui/material'
import React, { Suspense, lazy, useState } from 'react'
import { orange } from '../../constant/color'
import {Add as AddIcon, Menu as MenuIcon, Search as SearchIcon, Group as GroupIcon, Logout as LogoutIcon, Notifications as NotificationsIcon} from "@mui/icons-material";
import { useNavigate } from 'react-router-dom';
import { server } from '../../constant/config';
import { useDispatch, useSelector } from 'react-redux';
import { userNotExists } from '../../redux/reducers/auth';
import toast from 'react-hot-toast';
import axios from 'axios';
import { setIsMobile, setIsNotifications, setIsSearch} from '../../redux/reducers/misc';


const Search = lazy(() => import("../Specific/Search"));
const Notifications = lazy(() => import("../Specific/Notifications"));
const NewGroup = lazy(() => import("../Specific/NewGroup"))

const Header = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

   const handleMobile = () =>{
         dispatch(setIsMobile(true));
    }

    const openSearchDialog = () =>{
        dispatch(setIsSearch(true))       
    }
 
    const openNewGroup = () =>{
        setIsNewGroup((prev) => !prev);
    }
    

    const navigateToGroup = () =>navigate("/groups");

    const openNotification = () => {
        dispatch(dispatch(setIsNotifications(true)))
    }

    const logOutHandler = async() => {
    
        try {
            const {data} = await axios.get(`${server}/api/v1/user/logout`, {
                withCredentials: true,}
            );
            dispatch(userNotExists());
            toast.success(data.message);
        } catch (error) {
           console.log(error);
            toast.error(error?.response?.data?.message || "Something went wrong");
        }
    }


      
     
    const {  isSearch, isNotification } = useSelector(state => state.misc)





    const [isNewGroup, setIsNewGroup] = useState(false);
    
       

   
       
    

    
    return <>
    <Box sx={{
        flexGrow: 1
    }}  height={"4rem"}>
        <AppBar position='static' sx={{
            bgcolor: orange,
        }}>
    <Toolbar>
        <Typography variant='h6' sx={{
            display: {xs: "none", sm: "block"}
        }}>
            ChatApp
        </Typography>
        <Box  sx={{
            display: {xs: "block", sm: "none"}
         }}>
            

            <Tooltip title="Manage">
                <IconButton color="inherit" onClick={handleMobile}>
             <MenuIcon />
            </IconButton>
            </Tooltip>
       </Box>

       <Box  sx ={{
         flexGrow:1
       }} /> 

       <Box>

        <IconBtn title={"Search"}
        icon={<SearchIcon/>}
        onClick={openSearchDialog}  />

        <IconBtn title={"Add Group"}
        icon={<AddIcon/>}
        onClick={openNewGroup}  />

       <IconBtn title={"Manage Group"}
        icon={<GroupIcon/>}
        onClick={navigateToGroup}  />

        <IconBtn title={"Notifications"}
        icon={<NotificationsIcon/>}
        onClick={openNotification}  />

        <IconBtn title={"Log Out"}
        icon={<LogoutIcon/>}
        onClick={logOutHandler}  />

             
    </Box>
    </Toolbar>
    </AppBar>
    </Box>

    {
       
        isSearch && (
            <Suspense fallback={<Backdrop open />}>
            <Search />
            </Suspense>
        )
    }

{
       
       isNotification && (
           <Suspense fallback={<Backdrop open />}>
            <Notifications />
           </Suspense>
       )
   }


{
       
       isNewGroup && (
           <Suspense fallback={<Backdrop open />}>
           <NewGroup />
           </Suspense>
       )
   }

    </>
}


const IconBtn = ({title, icon, onClick}) => {
    return (
        <Tooltip title={title}>
        <IconButton color="inherit" size='large' onClick={onClick}>
        {icon}
        </IconButton>
        </Tooltip>         
    )
}

export default Header