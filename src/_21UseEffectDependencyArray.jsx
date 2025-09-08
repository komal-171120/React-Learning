import React, { useEffect, useState } from 'react';
export default function _21UseEffectDependencyArray() {
  let [counter, setcounter] = useState(0);
  let [data, setdata] = useState(100);

  let updatecounter =()=> 
    {
    setcounter(1);
  }

  let updateData = ()=> 
    {
    setdata(data- 5);
  }

  useEffect(() => 
    {
     console.log("Component is in mount Phase...");
     console.log("Component is in update phase...")
    if(counter<= 50)
    {
        console.log("counter is " + counter)
        setcounter(counter+1);
    }
  }, [counter]); //ya thikani array madhe aapan counter dila aahe mahnun fakt counter ch update honar
  // runs on mount and every time 'counter' changes
  // counter chi value update zali tr ch useEffect la call jato
  

  return (
    <div>
      <h1>Counter is {counter}</h1>
      <h2>Data is {data}</h2>
      <button onClick={updatecounter}>Click to  Update Counter</button>
      <button onClick={updateData}>Click Here To Update Data</button>
    </div>
  );
}
