import React, {useState} from 'react';
import Container from '@mui/material/Container'
import Paper from  '@mui/material/Paper';
import { Avatar, Button, IconButton, Stack, TextField, Typography } from '@mui/material';
import {Block, CameraAlt as CameraAltIcon, ContentCopy}from '@mui/icons-material';
import { VisuallyHiddenInput } from '../components/styles/styledComponent';
import {useInputValidation, useFileHandler } from "6pp";
import {userNameValidator} from "../utils/vd"
import { useDispatch } from 'react-redux';
import { userExists } from '../redux/reducers/auth';
import toast from 'react-hot-toast';
import axios from 'axios';
import { server } from '../constant/config';



 

function Togin() {

    
  const avatar = useFileHandler("single"); 
  const [isLogin, setIsLogin] = useState(true);
  const Togglelogin = ()=> setIsLogin((prev)=> !prev);
  const name = useInputValidation("");
  const bio =  useInputValidation("");
  const username = useInputValidation("", userNameValidator);
  const password = useInputValidation();

  const dispatch = useDispatch();

  const handleSignUp = async(e)=>{
        e.preventDefault();
        const formData = new FormData(); 

        formData.append("avatar", avatar.file);
        formData.append("name", name.value);
        formData.append("bio", bio.value);
        formData.append("username", username.value);
        formData.append("password", password.value);

        try {
            
        const {data} = await axios.post(`${server}/api/v1/user/new`, formData,

               {
                withCredentials: true,
                headers: {
                    "content-type": "multipart/form-data"
                }
               }           
        )

        dispatch(userExists(true));
        toast.success(data.message);

        } catch (error) {
            toast.error(error?.response?.data?.message || "Something went wrong");
        }

  }


  const handleLogin = async (e)=>{
    e.preventDefault();

    const config = {
        withCredentials: true,
        headers: {
            "content-type": "application/json",
        }
    };
    try {
        const {data} = await axios.post(`${server}/api/v1/user/login`, {         
            username: username.value,
            password: password.value,
        },
    
        config,
    );
  
    dispatch(userExists(true));
    toast.success(data.message);
    } catch (error) {
        console.log(error);
        toast.error(error?.response?.data?.message || "Something went wrong");
    }   
}

return  <Container component={"main"} maxWidth="xs" sx={{
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
}}>  
 <Paper elevation={3} sx =
 {{padding: "10px", 
   display: "flex",
   flexDirection: "Column",
   alignItems: "center"}}>


    {
    isLogin ? <>
    <Typography variant='h5'>Login</Typography>
    <form style={{
        width: "100%",
        margin: "1rem"
    }}
    onSubmit = {handleLogin}>
       
        <TextField 
        required
        fullWidth
        label='username'
        margin='normal'
        variant='outlined'
        value={username.value}
        onChange={username.changeHandler}
        />

<TextField 
        required
        fullWidth
        label='password'
        type='password'
        margin='normal'
        variant='outlined'
        value={password.value}
        onChange={password.changeHandler}
        />

        <Button sx={{
           marginTop: "1rem",
           }}
        variant='contained'
        color='primary'
        type='submit'
        fullWidth
         >Login</Button>

        <Typography textAlign={"center"} m={"1rem"}>OR</Typography>
        <Button 
        variant='text'
        onClick={Togglelogin}
        fullWidth
        >SIGN UP INSTEAD</Button>
       
    </form>
    
    </> :  <>
    <Typography variant='h5'>Sign UP</Typography>
    <form style={{                   
        width: "100%",
        margin: "1rem",
      
    }}
    onSubmit = {handleSignUp}> 
        
     

        <Stack position={"relative"} width={"10rem"} margin={"auto"}>
             <Avatar sx = {{
               width: "10rem",
               height: "10rem",
               objectFit: "contain"
             }}
             src={avatar.preview}
             />
             


           <IconButton
           sx = {{
             position: "absolute",
             bottom: 0,
             right: 0,
             color: "white",
             bgcolor: "rgba(0,0,0,0.5)",  
             ":hover":{
             bgcolor: "rgba(0,0,0,0.7)",
             }
           }}
           component="label"
           >
            <>
            <CameraAltIcon /> 
            <VisuallyHiddenInput type="file" onChange={avatar.changeHandler}/> 
           
           </>
           </IconButton>   
             
        </Stack>

        {
               avatar.error && (
                <Typography color="error" variant="caption" m={"1rem auto"} width={fit-Content} display={Block}>
                    {avatar.error}
                </Typography>
               )
        }
        
        <TextField 
        required
        fullWidth
        label='name'
        margin='normal'
        variant='outlined'
        value={name.value}
        onChange={name.changeHandler}
        />
        
        <TextField 
        required
        fullWidth
        label='Bio'
        margin='normal'
        variant='outlined'
        value={bio.value}
        onChange={bio.changeHandler}
        />

        <TextField 
        required
        fullWidth
        label='username'
        margin='normal'
        variant='outlined'
        value={username.value}
        onChange={username.changeHandler}
        />

        {
            username.error && (
                <Typography color="error" variant="caption">
                    {username.error}
                </Typography>
            )
        }

<TextField 
        required
        fullWidth
        label='password'
        type='password'
        margin='normal'
        variant='outlined'
        value={password.value}
        onChange={password.changeHandler}
        />



        <Button sx={{
           marginTop: "1rem",
           }}
        variant='contained'
        color='primary'
        type='submit'
        fullWidth
         >Sign UP</Button>

        <Typography textAlign={"center"} m={"1rem"}>OR</Typography>
        <Button 
        variant='text'
        onClick={Togglelogin}
        fullWidth
        >LOGIN IN INSTEAD</Button>
       
    </form>
    
    </>
    }

 </Paper> 
</Container>

}
export default Togin