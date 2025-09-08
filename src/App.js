import logo from './logo.svg';
import './App.css';
import ClassComponent from './_1 ClassComponent';
import ClassVariable from './_2 .ClassVariable';
import StateDemo from './_5 .StateDemo';
import Counter from './_3 Counter';
import IncreaseCounter from './_4 .IncreaseCounter';
import PropsDemo from './_6 .PropsDemo';
import _7ConditionalRendering from './_7ConditionalRendering';
import _8CounterToggle from './_8CounterToggle';
import _13_ConditionalFunction from './_13_ConditionalFunction';
import _14_ClassComponentLifecycle from './_14_ClassComponentLifecycle';
import _9_PropsRenderingExample from './_9_PropsRenderingExample';
import _10FunctionalComponent from './_10FunctionalComponent';
import _15_ShouldComponentUpdate from './_15_ShouldComponentUpdate';
//  import _16_nextPropsAndnextStateExample from './_16_NextPropsAndnextStateExample';
import _17_ComponentDidUpdate from './_17_ComponentDidUpdate';
import _18_ComponentWillUnmount from './_18_ComponentWillUnmount';
import _19FunctionalComponentLifecycleUseEffectHook from './_19FunctionalComponentLifecycleUseEffectHook';
import _20UseEffectUpdate from './_20UseEffectUpdate';
import _21UseEffectDependencyArray from './_21UseEffectDependencyArray';
import _22Clock from './_22Clock';
import _23FormHandling from './_23FormHandling';
import _24CheckBox from './_24CheckBox';
import _25FormValidation from './_25FormValidation';
import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Contact from './Contact';
import { Link } from 'react-router-dom';
import _26Service from './_26Service';
import _27User from './_27User';
import _28Employee from './_28Employee';
import _29ExternalCss from './_29ExternalCss';


function App() {
  let [isvisible , setIsvisible] = useState(true);
  let[showclock ,setshowclock] = useState(true);
  return (
    <div>
      <h1>Welcome To React js Session</h1>
      <h2> This is First Js Example</h2>
      <h3>hello</h3>
      <h4>Komal</h4>


      <ClassComponent></ClassComponent>
      <ClassVariable></ClassVariable>
      <StateDemo></StateDemo>
      <Counter></Counter>
      <IncreaseCounter></IncreaseCounter>
      <hr></hr>
      <PropsDemo name = "Meena" age = "20" emp={{"empid" : 101 , "salary" : 25000}}></PropsDemo>
      <hr></hr>
      <_7ConditionalRendering></_7ConditionalRendering>
      <hr></hr>
      <_8CounterToggle></_8CounterToggle>
      <hr></hr>
      <_9_PropsRenderingExample product={{"prodName" : "Computer" , "price" : 35000, "instock" : false}}></_9_PropsRenderingExample>
      <hr></hr>
      <_10FunctionalComponent></_10FunctionalComponent>
      <hr></hr>
      <_13_ConditionalFunction></_13_ConditionalFunction>
      <hr></hr>
      <_14_ClassComponentLifecycle></_14_ClassComponentLifecycle>
      <hr></hr>
      <_15_ShouldComponentUpdate></_15_ShouldComponentUpdate>
       {/* <_16_NextPropsAndnextStateExample></_16_NextPropsAndnextStateExample>  */}
      <hr></hr>
      <_17_ComponentDidUpdate></_17_ComponentDidUpdate>
      <hr></hr>
      { 
      isvisible?<_18_ComponentWillUnmount></_18_ComponentWillUnmount>:null
      }
      <button onClick={()=>{setIsvisible(!isvisible)}}>Update isvisible</button>
      <hr></hr>
   <_19FunctionalComponentLifecycleUseEffectHook></_19FunctionalComponentLifecycleUseEffectHook>
   <hr></hr>
   <_20UseEffectUpdate></_20UseEffectUpdate>
   <hr></hr>
   <_21UseEffectDependencyArray></_21UseEffectDependencyArray>
   <hr></hr>
  
   
   
    <div>
      {showclock?<_22Clock></_22Clock>:null}
      <button onClick={()=>{setshowclock(!showclock)}}>{showclock? 'Hide clock':'show clock'} 
      </button>
    </div>

    <hr></hr>
     <_23FormHandling></_23FormHandling>
    <hr></hr>
    <_24CheckBox></_24CheckBox>
    <hr></hr> 
    <_25FormValidation></_25FormValidation>  
    <_26Service></_26Service> 
    <BrowserRouter>
    <Routes>
      <Route path = "/home" element = {<Home/>}></Route>
      <Route path = "/about" element = {<About/>}></Route>
      <Route path = "/contact" element = {<Contact/>}></Route>
      <Route path = "/service" element = {<_26Service/>}></Route>
      <Route path = "/user/:id/:name" element = {<_27User/>}></Route>
      <Route path = "/emp/:empid/:nm" element = {<_28Employee/>}></Route>
    </Routes>
    <nav>
      <Link to ="/home" style={{"marginLeft":"20px"}}>Home</Link>
      
      <Link to = "/about"style={{"marginLeft":"20px"}}>About</Link>
      
      {/* <Link to = "/contact">Contact</Link>  */}
      <a href='/contact'style={{"marginLeft":"20px"}}>Contact</a>
      
      <Link to = "/service"style={{"marginLeft":"20px" ,"backgroundColor" : "pink" , "padding" : "10px", }}>Service</Link>
      <Link to = "/user/101/parth"style={{"marginLeft":"20px" ,"backgroundColor" : "pink" , "padding" : "10px", }}>User101</Link>
      <Link to = "/user/102/jay"style={{"marginLeft":"20px" ,"backgroundColor" : "pink" , "padding" : "10px", }}>User102</Link>
       <Link to = "/emp/201/Komal"style={{"marginLeft":"20px" ,"backgroundColor" : "pink" , "padding" : "10px", color : "green"}}>Employee201</Link>
    </nav>
    </BrowserRouter>
    <_29ExternalCss></_29ExternalCss>
    
      
    </div>
    
  );
}

export default App;
