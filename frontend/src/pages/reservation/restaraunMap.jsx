import React from 'react'
import { useEffect, useState } from 'react'
import RestarauntGet from '../../api/axios/reservation/restarauntGet'
import table4 from "../../assets/images/Four-seat wooden dining table sprite.png";
import RestaurantTable from './restaurantTable';

const tableImages= {
        "table_4_seat": table4
    }



const RestaraunMap =  () => {
  const [tables, setTables] = useState([]);

  const restarauntMapGet=async()=>{ 
    const data=await RestarauntGet(1); 
    setTables(data)};

  useEffect(()=>{
     restarauntMapGet()
  }, []);

  return (
     <div className="restaurant-map">
        {tables.map(table => (
            <RestaurantTable
                key={table.id}
                image={tableImages[table.image]}
                x={table.x}
                y={table.y}
            />
        ))}
    </div>
  )
}

export default RestaraunMap