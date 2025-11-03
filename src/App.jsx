import { createStore } from 'redux'
import Comp1 from './Comp1'
import Comp2 from './Comp2'
import { Provider } from 'react-redux'


function reducer(state=0,action){
  if(action.type=="INCREMENT"){
    return state+1
  }
  else{
    return state
  }
}

const countStore=createStore(reducer)

function App() {
  return (
    <Provider  store={countStore} >
      <Comp1/>
      <Comp2/>

    </Provider>
  )
}

export default App