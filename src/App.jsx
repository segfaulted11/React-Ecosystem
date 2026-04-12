import { Suspense } from 'react'
import './App.css'
import Navbar from './Component/com/Navbar'
import Pricing from './Component/com/Pricing'

const pricingJSON = fetch("pricingData.json").then(res => res.json())


function App() {

  return (
    <>

<Navbar></Navbar>

<Suspense fallback={<span className="loading loading-spinner loading-xl"></span>
}>
    <br />
<Pricing pricingJSONProps={pricingJSON}></Pricing>
</Suspense>

    </>
  )
}

export default App