import React from 'react'
import Container from '@mui/material/Container'
import Paper from  '@mui/material/Paper';
import { Avatar, Button, IconButton, Stack, TextField, Typography } from '@mui/material';
import {useInputValidation } from "6pp";
import { Navigate } from 'react-router-dom'

const isAdmin = false;
 


const AdminLogin = ()  => {

    const submitHandler = (e) => {

        e.preventDefault();
        console.log("submit");
    }
   
    const secretKey = useInputValidation("");

    if(isAdmin){
        return <Navigate to="/admin/dashboard" />
    }


  return (
    <Container component={"main"} maxWidth="xs" sx={{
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
    
    
    
        <Typography variant='h5'>Admin Login</Typography>
        <form style={{
            width: "100%",
            margin: "1rem"
        }}
        onSubmit = {submitHandler}>
           
    
    <TextField 
            required
            fullWidth
            label='Secret Key'
            type='password'
            margin='normal'
            variant='outlined'
            value={secretKey.value}
            onChange={secretKey.changeHandler}
            />
    
            <Button sx={{
               marginTop: "1rem",
               }}
            variant='contained'
            color='primary'
            type='submit'
            fullWidth
             >Login</Button>           
        </form>
        
        
    
     </Paper> 
    </Container>
    
  )
}

export default AdminLogin