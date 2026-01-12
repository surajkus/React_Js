
import React from 'react'
import Cards from './components/cards'
const App = () => {
  return (
    <div className='box'>
    <Cards user ='suraj' age={18}  img='https://images.unsplash.com/photo-1765211003784-a82564cb8d3d?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxN3x8fGVufDB8fHx8fA%3D%3D'/>
    <Cards user ='kundan' age={28} img='https://plus.unsplash.com/premium_photo-1739959814894-ee7360d0553b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzOXx8fGVufDB8fHx8fA%3D%3D' />
    <Cards user ='Rakesh' age={13} img='https://images.unsplash.com/photo-1767528137321-870256e722b2?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1NXx8fGVufDB8fHx8fA%3D%3D' />
    <Cards user ='Ram' age={12} img='https://images.unsplash.com/photo-1761839257661-c2392c65ea72?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2NHx8fGVufDB8fHx8fA%3D%3D' />
    </div>
  )
}

export default App
