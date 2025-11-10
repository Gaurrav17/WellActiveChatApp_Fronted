import { Stack, Box } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import moment from 'moment';
import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/Layout/AdminLayout';
import Table from '../../components/Shared/Table';
import { dashboardData } from '../../constant/SampleData';
import { fileFormat, transFormImage } from '../../lib/Features';
import RenderAttachment from '../../components/Shared/RenderAttachment';




const columns = [{
  field: "id",
  headerName: "ID",
  headerClassName: "table-header",
  width: 200
},
{
field: "attachment",
headerName: "Attachments",
headerClassName: "table-header",
width: 200,
renderCell: (params) =>{
    
  const {attachment} = params.row;


 


  return attachment?.length >0 ? attachment.map((i)=>{
    const url = i.url;
    const file = fileFormat(url);
     return <Box> <a href={url}
                     download
                     target="_blank"
                     style = {{
                      color: "black"
                     }}
          
    
    >
      {RenderAttachment(file, url)}
      </a>  </Box> 
  }): "No Attachments";

  // return (<Avatar alt={params.row.name} src={params.row.avatar} />)
}
}
,
{
field: "content",
headerName: "Content",
headerClassName: "table-header",
width: 400,
},
{
field: "sender",
headerName: "Sent By",
headerClassName: "table-header",
width: 200,
renderCell: (params) => (<Stack>
  <Avatar alt = {params.row.sender} src = {params.row.sender.avatar}/> 
           <span>{params.row.sender.name}</span>
</Stack>),
},
{
field: "chat",
headerName: "chat",
headerClassName: "table-header",
width: 220,
},
{
field: "groupChat",
headerName: "Group Chat",
headerClassName: "table-header",
width: 100,
},
{
field: "createdAt",
headerName: "Time",
headerClassName: "table-header",
width: 200,
},
]





const MessageManagement = () => {

  // const [rows, setRows] = useState([]);

 
useEffect(() => {
  setRows(dashboardData.messages.map(i=>({
    ...i, id: i._id,
    sender: {
      name: i.sender.name,
      avatar: transFormImage(i.sender.avatar, 50),
    },
    createdAt: moment(i.createdAt).format("MMM Do YY"),
  })))

}, [])

  const [rows, setRows] = useState([]);
  return (
    <AdminLayout>
      <Table heading={"All Messages"} columns={columns} rows={rows} />
    </AdminLayout>
  );
};







export default MessageManagement