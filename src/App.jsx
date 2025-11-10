import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectRoute from "../src/components/auth/ProtectRoute";
import { LayoutLoaders } from "./components/Layout/Loaders";
import axios from 'axios';
import { server } from './constant/config';
import { useDispatch, useSelector } from 'react-redux'
import { userExists, userNotExists } from './redux/reducers/auth';
import  { Toaster } from 'react-hot-toast';
import { SocketProvider } from './utils/socket';

const Home = lazy(()=> import("./pages/Home"));
const Togin = lazy(()=> import("./pages/Togin"));
const Chat =  lazy(()=> import("./pages/Chat"));
const Groups =  lazy(()=> import("./pages/Groups"));
const NotFound =  lazy(()=> import("./pages/NotFound"));

const AdminLogin =  lazy(()=> import('./pages/Admin/AdminLogin'));

const DashBoard =  lazy(()=> import('./pages/Admin/DashBoard'));

const ChatManagement =  lazy(()=> import('./pages/Admin/ChatManagement'));
const MessageManagement =  lazy(()=> import('./pages/Admin/MessageManagement'));

const UserManagement =  lazy(()=> import('./pages/Admin/UserManagement'));




function App() {

  const dispatch = useDispatch();

  const {user, loader} = useSelector(state => state.auth)

  useEffect(() => {
       axios.get(`${server}/api/v1/user/me`, {withCredentials: true})
      .then(({data}) => dispatch(userExists(data.user)))
      .catch((err) =>{
        dispatch(userNotExists())})
  }, [dispatch]);


  return loader? <LayoutLoaders /> : (
    <BrowserRouter>
    <Suspense fallback={<LayoutLoaders />}> 
    <Routes>
    <Route element={<SocketProvider><ProtectRoute user={user} /></SocketProvider>}>
    <Route path = "/" element = { <Home /> } />        
    <Route path = "/chat/:chatID" element = {<Chat />}/> 
    <Route path = "/groups" element = {<Groups />}/>       
    </Route>

    <Route path = "/login" element = { <ProtectRoute user={!user} redirect='/'>
      <Togin /> 
      </ProtectRoute>}
      />
    <Route path='/admin' element={<AdminLogin/>} />
    <Route path="/admin/dashboard" element={<DashBoard/>} />
    <Route path="/admin/user-management" element={<UserManagement/>} />
    <Route path="/admin/message-management" element={<MessageManagement/>} />
    <Route path="/admin/chat-management" element={<ChatManagement/>} />
    <Route path = "*" element = { <NotFound /> } />
    </Routes>    
   </Suspense> 
   <Toaster position='bottom-center'/>
   </BrowserRouter>
  );
};








export default App