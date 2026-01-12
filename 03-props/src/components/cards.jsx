import React from 'react'

const cards = (props) => {
    // console.log(props);
  return (
    <div className='box'>
       <div className='card'>
        <img src={props.img} alt="" />
        <h1>{props.user},{props.age}</h1>
        <p>Lorem ipsum dolor sit, amet consectetur
            deserunt?</p>
           <button>Click Here</button>
      </div>
    </div>
  )
}

export default cards;
