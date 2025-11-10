import moment from "moment";


const fileFormat = (url="") => {
  
    const fileExt = url.split(".").pop();

    if(fileExt === "mp4"||fileExt === "webm"||fileExt === "ogg")
        return "video";
    
     if(fileExt === "mp3"||fileExt === "wev" )
        return "audio";
    
     if(fileExt === "png"||fileExt === "jpg" || fileExt === "jpeg" || fileExt === "gif")
        return "image";
    
   
        return "file";
    

}



const transFormImage = (url = "", width = 100) => {
   // if (!url) {
   //   throw new Error("URL cannot be an empty string");
   // }
 
   // const newUrl = url.replace("upload/", `upload/dpr_auto/w_${width}/`);
   // return newUrl;
 };
 

const getLast7Days = () =>{

  const currentDate = moment();
  const last7days = [];

  for(let i = 0; i<7; i++){
     last7days.unshift(currentDate.format("MMM D"));
     currentDate.subtract(1, "days");
  }
  return last7days;
}


export {fileFormat, transFormImage, getLast7Days};