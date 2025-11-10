import { Close as CloseIcon, Dashboard as DashboardIcon, ExitToApp as ExitToAppIcon, Groups as GroupsIcon, ManageAccounts as ManageAccountsIcon, Menu as MenuIcon, Message as MessageIcon } from '@mui/icons-material';
import { Box, Drawer, Grid, IconButton, Stack, Typography, styled } from "@mui/material";
import React, { useState } from 'react';
import { Link as LinkComponent, useLocation } from "react-router-dom";
import { Navigate } from "react-router-dom";




const Link = styled(LinkComponent)({
textDecoration: "none", 
borderradius: "2rem",
color: "black", 
padding: "1rem 2rem",
"&:hover": {
    color: "rgba(0, 0, 0, 0.54)", 
},
})

export const AdminTabs = [{

 name: "DashBoard",
 path: "/admin/dashboard",
 icon: <DashboardIcon />,

},
{

    name: "User",
    path: "/admin/user-management",
    icon: <ManageAccountsIcon/>,
   
   },
   {

    name: "Chat",
    path: "/admin/chat-management",
    icon: <GroupsIcon />,
   
   },
   {

    name: "Message",
    path: "/admin/message-management",
    icon: < MessageIcon/>,
   
   },
]

const SideBar = ({w = "100%"}) =>{
    
    const location = useLocation();
    const logoutHandler = () => {
        console.log("Logout"); 
    };
    
    return(
       
       <Stack width = {w}
       direction={"column"}
       p = {"3rem"}
       spacing={"3rem"}       
       >
      <Typography
          variant="h5"
          textTransform={"uppercase"}      
      >
        WellBoom Data
      </Typography>

    <Stack  spacing={"1rem"}>
         {
          AdminTabs.map((tab)=>(
           <Link key={tab.path} to = {tab.path}
             sx = {
                   location.pathname === tab.path && {
                    bgcolor: "black",
                    color: "white",
                    ":hover":{
                        color: "white"
                    }
                }

             }
           
           >
           
            <Stack direction={"row"}  alignItems={"center"} spacing={"1rem"}>


              {tab.icon} 
                <Typography fontSize={"1.2rem"}>{tab.name}</Typography>
            </Stack>
           </Link>
          ))
        } 




       <Link onClick={logoutHandler}>

            <Stack direction={"row"}  alignItems={"center"} spacing={"1rem"}>

                <ExitToAppIcon />
             
                <Typography fontSize={"1.2rem"}>Logout</Typography>
            </Stack>
           </Link>
    </Stack>



       </Stack>
       
    )
}

const isAdmin = true;

const AdminLayout = ({children}) => {


    const [isMobile, setIsMobile] = useState(false);

     const  handleClose  =  () => { setIsMobile(false)}; 
  
    const  handleMobile = () => {

        setIsMobile(!isMobile)
    }

   if(!isAdmin) return <Navigate to="/admin" />

    return (
    <Grid container minHeight={"100vh"}>
        <Box sx={{
              display: {xs: "block", md: "none"},
              position: "fixed",
              right: "1rem",
              top: "1rem",
        }}>

            <IconButton onClick={handleMobile}>

                {
                    isMobile? <CloseIcon />:  <MenuIcon />
                }
           
            </IconButton>
           
        </Box>

        <Grid item md={4} lg={3} 
          sx={{
            display:{
                 xs: "none",
                 md: "block",
            }
          }}
        
        >
         <SideBar />
        </Grid>
        <Grid item
          xs={12}
          md={8}
          lg={9}
          sx = {{
            bgcolor: "#f5f5f5",
          }}
        
        >
         {children}
        </Grid>


        <Drawer open={isMobile} onClose={handleClose}>
          <SideBar w = "50vw" />
        </Drawer>

    </Grid>
  ); 
}

export default AdminLayout