import Navbar from './Components/Homepage/Navbar/Navbar'
import './App.css'
import Banner from './Components/Homepage/Banner/Banner'
import Players from './Components/Homepage/Players/Players';
import { Suspense, useState } from 'react';
import { ToastContainer } from 'react-toastify';

const fetchPlayer = async()=> {
  const res = await fetch('/data.json');
  return res.json();
}

function App() {

  const playerPromise = fetchPlayer();
  const [coins,setCoins] = useState(50000)

  return (
    <>
     <Navbar coins={coins}></Navbar>
     <Banner></Banner>
     <Suspense fallback={<p>Loading..</p>}>
        <Players playerPromise = {playerPromise} setCoins={setCoins} coins={coins}></Players>
     </Suspense>

    {/* tostify show korar jonno eta lagbe */}
     <ToastContainer />
    </>
  )
}

export default App
