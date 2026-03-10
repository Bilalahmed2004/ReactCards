const Card = (props) => {
  return (
    <div className="card">
    <div className="top">
       <button>{props.available}</button>
       <h3>{props.pay}</h3>
     </div>
     <div className="center">
       <img src={props.img} alt="" />
       <h1>{props.name}</h1>
       <h2>{props.profession}</h2>
       <h3>{props.designation}</h3>
       <div className='tag'>
         <h4>{props.lang1}</h4>    
         <h4>{props.lang2}</h4>
         <h4>{props.lang3}</h4>
       </div> 
   </div>
   <div className="bottom">
     <p>{props.para}</p>
     <button>{props.button}</button>
   </div>
   </div>
    )
}
export default Card