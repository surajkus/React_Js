import React from 'react'
import {Bookmark} from 'lucide-react'

const cards = (props) => {
    console.log(props.brandLogo);
    return (
        <div className='container'>
            <div className='parent'>
                <div className='Top'>
                    <img src={props.brandLogo} alt="" />
                    <button className='btn'>Save   <Bookmark size={12} /></button>
                </div>

                <div className='middle'>
                    <p>{props.company}<span>  {props.date}</span></p>
                    <h3>{props.post}</h3>
                    <div className='sub-midd'>
                        <h5>{props.Tag1}</h5>
                        <h5>{props.Tag2}</h5>
                    </div>
                </div>
                <br /><br /><br /><br /><br />
                <hr />

                <div className='footer'>
                    <div className='footers'>
                        <h3>{props.pay}</h3>
                        <span>{props.location}</span>
                    </div>
                    <button className='btn1'>Apply now</button>
                </div>
            </div>
        </div>
    )
}

export default cards
