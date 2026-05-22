import { useState } from 'react'
import Buttons from './components/Buttons'

const App = () => {
  const data =[{color:'red'},{color:'chocolate'},{color:'green'},{color:'olive'},{color:'blue'},{color:'crimson'},{color:'darkorange'},{color:'magenta'}]

  const [color, setColor] = useState('coral')
  return (
    <div className='outer-container' style={{backgroundColor:color}}>
      <div className='main-container'>
      {data.map((item,idx)=>{
        return <Buttons data = {item} key={idx}  setColor={setColor}  />
      })}
    </div>
    </div>
  )
}
export default App