import {
  Avatar,
  Button,
  Dialog,
  DialogTitle,
  ListItem,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import React, { memo, useEffect, useState } from "react";
//import { sampleNotifactions } from '../../constant/SampleData';
import { useAcceptFriendRequestMutation, useGetNotificationsQuery } from "../../redux/api/api";
import { useErrors } from "../../hooks/hook";
import { useDispatch, useSelector } from "react-redux";
import { setIsNotifications } from "../../redux/reducers/misc";
import toast from "react-hot-toast";

const Notifications = () => {
  const { isLoading, data, error, isError } = useGetNotificationsQuery();

  const [notificationData, setNotificationData] = useState([]);

  useEffect(() => {
    if (data?.allRequst?.length > 0) {
      setNotificationData(data?.allRequst);
    }
  }, [data?.allRequst]);

  useErrors([{ error, isError }]);

 const { isNotification } = useSelector((state) => state.misc);

 const dispatch = useDispatch();

 const [ acceptRequest ] = useAcceptFriendRequestMutation();

 const closeHandler = () => {dispatch(setIsNotifications(false))}
  

 const friendRequestHandler = async(_id, accept) => {

  dispatch(setIsNotifications(false));
  
    try {
       
      const res = await acceptRequest({requestId:_id, accept})

      if(res.data?.success){
        console.log("use Socket");
        toast.success(res.data.message);
      }
      else{
        toast.error(res.data?.error || "Something went wrong");
      }


    } catch (error) {
      
      toast.error("Something went wrong");
      console.log(error);
    }



}; 


  return (
    <Dialog open = { isNotification } onClose={closeHandler}>
      <Stack
        sx={{
          xs: "1rem",
          sm: "2rem",
          maxWidth: "25rem",
        }}
      >
        <DialogTitle>Notifications</DialogTitle>

        {isLoading ? (
          <Skeleton />
        ) : (
          <>
            {data?.allRequst?.length > 0 ? (
              data?.allRequst?.map(({ sender, _id }) => (
                <NotifactionItem
                  sender={sender}
                  _id={_id}
                  handler={friendRequestHandler}
                  key={_id}
                />
              ))
            ) : (
              <Typography textAlign={"center"}>No notifactions</Typography>
            )}
          </>
        )}
      </Stack>
    </Dialog>
  );
};

const NotifactionItem = memo(({ sender, _id, handler }) => {
  const { name, avatar } = sender;

  return (
    <ListItem>
      <Stack
        direction={"row"}
        alignItems={"center"}
        spacing={"1rem"}
        width={"100%"}
      >
        <Avatar src={avatar} />
        <Typography
          variant="body1"
          sx={{
            flexGrow: "1",
            display: "-webkit-flex",
            WebkitLineClamp: 1,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis",
            width: "100%",
          }}
        >
          {`${name} Sent you a friend request`}
        </Typography>
        <Stack
          direction={{
            xs: "column",
            sm: "row",
          }}
        >
          <Button onClick={() => handler(_id, true)}>Accept</Button>
          <Button color="error" onClick={() => handler(_id, false)}>Reject</Button>
        </Stack>
      </Stack>
    </ListItem>
  );
});

export default Notifications;
