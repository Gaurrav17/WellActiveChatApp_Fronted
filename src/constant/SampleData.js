
export const sampleChats = [{
    avatar: "https://www.w3schools.com/howto/img_avatar.png",
    name: "john doe",
    _id: "1",
    groupChat: false,
    members: ["1", "2"],
},
{
    avatar: "https://www.w3schools.com/howto/img_avatar.png",
    name: "john boe",
    _id: "2",
    groupChat: false,
    members: ["1", "2"],
},

]

export const sampleUsers = [
    {
        avatar: "https://www.w3schools.com/howto/img_avatar.png",
        name: "john doe",
        _id: "1",
    },
    
    {
    avatar: "https://www.w3schools.com/howto/img_avatar.png",
    name: "john boe",
    _id: "2",
}]



export const sampleNotifactions = [
    {
        
        Sender:{
            avatar: "https://www.w3schools.com/howto/img_avatar.png",
            name: "john doe",
        },
        _id: "1",
    },
    
    {
        Sender:{
            avatar: "https://www.w3schools.com/howto/img_avatar.png",
            name: "john boi",
        },
    _id: "2",
}]


export const sampleMessage = [
    {
       attachments: [
            {
                 public_id: "asdsad",
                 url: "https://www.w3schools.com/howto/img_avatar.png", 

            }
       ], 
       
      content: "Lauda Ka MEssage Hai",
      _id: "jowjfejkojoioiwrfj",
      sender: {
         _id: "user._id",
         name: "chaman"
      },
     
       chat: "chatId",
       createAt: "2023-06-04T18:30:00.000Z",

    },


    {
        attachments: [
             {
                  public_id: "asdsad2",
                  url: "https://www.w3schools.com/howto/img_avatar.png", 
 
             }
        ], 
        
       content: "Lauda Ka MEssage Hai 2",
       _id: "jowjfejko2joioiwrfj2",
       sender: {
          _id: "iwfhehjibf",
          name: "chaman2"
       },
      
        chat: "chatId2",
        createAt: "2023-06-04T18:30:00.000Z",
 
     },
 

]
    

export const dashboardData = {
     users: [

        { 
            avatar: "https://www.w3schools.com/howto/img_avatar.png",
            _id: "1",
            name: "John Doe",
            username: "john_doe",
            friends: "20",
            groups: "5"
         },

         { 
            avatar: "https://www.w3schools.com/howto/img_avatar.png",
            _id: "2",
            name: "John Boe",
            username: "john_boi",
            friends: "20",
            groups: "5"
         }

     ],

     chats: [{
         name: "Bhaskar Gang",
         avatar: ["https://www.w3schools.com/howto/img_avatar.png"],
         _id: "1",
         groupChat: false,
         members: ["1", "2"],
         totalMembers: 2,
         totalMessage: 20,
         creator: {
                 name: "john Doe",
                 avatar: ["https://www.w3schools.com/howto/img_avatar.png"],
         },
        },
        {
            name: "Loda Gang",
            avatar: ["https://www.w3schools.com/howto/img_avatar.png"],
            _id: "2",
            groupChat: false,
            members: ["1", "2"],
            totalMembers: 2,
            totalMessage: 20,
            creator: {
                    name: "john Doe",
                    avatar: ["https://www.w3schools.com/howto/img_avatar.png"],
            },
           },


     ],

     messages:[{
        attachment: [
            { avatar: ["https://www.w3schools.com/howto/img_avatar.png"],}
        ],
        content: "LAUDA KA MESSAGE HAI",
        _id: "iuwdgwdhbhdcwdi",
        sender: {
            avatar: ["https://www.w3schools.com/howto/img_avatar.png"],
            name: "jhtu"
         },
         groupChat: true,
        chat: "chatID",
        createdAt: "2023-06-04T18:30:00.000Z"


     },
     {
        attachment: [],
        content: "LAHSON KA MESSAGE HAI",
        _id: "iuwdgwdhbhdndjdcwdi",
        groupChat: false,
        sender: {
            avatar: ["https://www.w3schools.com/howto/img_avatar.png"],
            name: "chusu"
         },
        chat: "chatID",
        createdAt: "2023-06-04T18:30:00.000Z"


     },
    
    
    
    
    
    
    ]



}
    