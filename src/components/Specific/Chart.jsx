import { ArcElement, CategoryScale, Chart as ChartJS, Filler, Legend, LineElement, LinearScale, PointElement, Tooltip } from "chart.js";
import React from 'react';
import { Line, Doughnut } from "react-chartjs-2";
import { getLast7Days } from "../../lib/Features";
import { orange } from "../../constant/color";



const labels = getLast7Days();

ChartJS.register(
    CategoryScale,
    Tooltip,
    Filler,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Legend
 );


 const LineChartOptions ={
    responsive: true,
    plugins:{
        legend:{
            display: false
        },
        title:{
            display: false
        },
    },
    scales:{
        x: {
            //display: false
            grid:{
                display: false
            }
        },
        y:{
           // display: false
           beginAtZero: true,
           grid:{
            display: false
        }
        },
    }
};

const LineChart = ({value=[]}) => {
  
    const data = {
         labels,
         datasets: [{
          data: value, //[1, 2, 34, 6, 8, 10, 12],
          label: "revenue",
          fill: false,
          backgroundColor: "red",
          borderColor: "red"
        },
    
    
    
    ]
      };
      
    return (
    <Line data={data} options={LineChartOptions}/>
  );
}

const doughnutChartOption = {

  responsive: "true",
  plugins:{
    legend:{
        display: false,        
    },
    // title:{
    //     display: false,
    // },
  },
  cutout: 120,

}



const DoughnutChart = ({value = [], labels = [],  style}) => {
    const data = {
        //labels,
        style,
        datasets: [{
         data: value, //[1, 2, 34, 6, 8, 10, 12],
         label: "Total Chats VS Groups Chats",
         backgroundColor: [orange, orange],
         borderColor: "red",
         offset: 40,
       },   
      ]
     };
     
    
    
    
    return (
      <Doughnut data={data} labels={labels} options={doughnutChartOption} style={{zIndex: 10}}/>
    );
  }



export { DoughnutChart, LineChart };
