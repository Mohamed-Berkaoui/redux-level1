import { useSelector } from "react-redux"

function Comp1() {
    const data=useSelector(a=>a)
  return (
    <fieldset>
    <legend>component 1</legend>
    <h1>{data}</h1>
    </fieldset>
  )
}

export default Comp1