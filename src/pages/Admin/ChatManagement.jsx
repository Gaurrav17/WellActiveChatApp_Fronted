import { Stack } from '@mui/material';
import Avatar from '@mui/material/Avatar';
import React, { useEffect, useState } from 'react';
import AdminLayout from '../../components/Layout/AdminLayout';
import AvatarCard from "../../components/Shared/AvatarCard";
import Table from '../../components/Shared/Table';
import { dashboardData } from '../../constant/SampleData';
import { transFormImage } from "../../lib/Features";

const columns = [
  {
    field: "id",
    headerName: "ID",
    headerClassName: "table-header",
    width: 200
  },
  {
    field: "avatar",
    headerName: "Avatar",
    headerClassName: "table-header",
    width: 150,
    renderCell: (params) => (<Avatar alt={params.row.name} avatar={params.row.avatar} />),
  },
  {
    field: "name",
    headerName: "Name",
    headerClassName: "table-header",
    width: 200,
  },
  {
    field: "totalMembers",
    headerName: "Total Members",
    headerClassName: "table-header",
    width: 200,
  },
  {
    field: "members",
    headerName: "Members",
    headerClassName: "table-header",
    width: 100,
    renderCell: (params) => <AvatarCard max={100} avatar={params.row.members} />
  },
  {
    field: "totalMessages",
    headerName: "Total Messages",
    headerClassName: "table-header",
    width: 200,
  },
  {
    field: "creator",
    headerName: "Created By",
    headerClassName: "table-header",
    width: 250,
    renderCell: (params) => (
      <Stack direction="row" alignItems="center" spacing={"1rem"}>
        <Avatar alt={params.row.creator.name} src={params.row.creator.avatar} />
        <span>{params.row.creator.name}</span>
      </Stack>
    )
  },
];

const ChatManagement = () => {

  const [rows, setRows] = useState([]);

  useEffect(() => {
    setRows(dashboardData.chats.map((i) => ({ ...i, id: i._id, avatar: i.avatar.map(i => transFormImage(i, 50)), 
      members: i.members.map(i => transFormImage(i, 50)),
      creator:{
         name: i.creator.name,
         avatar: transFormImage(i.creator.avatar, 50)
      }
    
     })));
  }, []);

  return (
    <AdminLayout>
      <Table heading={"All Chats"} columns={columns} rows={rows} />
    </AdminLayout>
  );
};

export default ChatManagement;
