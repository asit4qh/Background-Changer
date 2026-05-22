const Buttons = ({setColor,data}) => {  
    return (
    <div className="inner-container">
      <button onClick={()=>{
        setColor(data.color)
      }}
      style={{backgroundColor:data.color}}>{data.color}</button>
    </div>
  )
}

export default Buttons