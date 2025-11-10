import React from 'react';
import { Link } from '../styles/styledComponent';
import { Avatar, Box, Stack, Typography } from '@mui/material';
// import AvatarCard from './AvatarCard';
import { memo } from 'react';



const ChatItem = ({
    avatar, 
    name,
    _id,
    groupChat = false,
    sameSender,
    isOnline,
    newMessageAlert,
    index = 0,
    handleDeleteChat,    
}) => {
    return (
        <Link to={`/chat/${_id}`} sx={{
            padding: "0",
        }} onContextMenu={(e) => handleDeleteChat(e, _id, groupChat)}>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1rem',
                backgroundColor: sameSender ? "black" : "unset",
                color: sameSender ? "white" : "unset",
                justifyContent: 'space-between',
                position: "relative",
            }}>
                  {/* <AvatarCard avatar={avatar} key = {_id}/>  */}
                   <Avatar variant='round' src={avatar}/> 
                 
               
                <Stack>
                    <Typography>{name}</Typography>
                    {newMessageAlert && (
                        <Typography>{newMessageAlert.count} New Message </Typography>
                    )}
                </Stack>
                {isOnline && <Box sx={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    backgroundColor: "green", 
                    position: "absolute",
                    top: "50px",
                    right: "1rem",
                    transform: "translateY(-50%)"
                }} />}
            </div>
        </Link>
    );
    
}

export default memo(ChatItem);
