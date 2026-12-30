import React from 'react'  

const RestaurantTable = ({  image, x, y  }) => {

    return (
        <img
            src={image}
            alt="Restaurant table"
            style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                transform: "translate(-50%, -50%)"
            }}
        />
    );
};


export default RestaurantTable;