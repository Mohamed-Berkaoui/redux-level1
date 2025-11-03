import { useDispatch } from 'react-redux'

function Comp2() {
    const dispatch =useDispatch()
    function handleInc(){
        dispatch({type:"INCREMENT"})
    }
  return (
    <fieldset>
    <legend>component 2</legend>
    <button onClick={handleInc}>inc</button>
    </fieldset>
  )
}

export default Comp2