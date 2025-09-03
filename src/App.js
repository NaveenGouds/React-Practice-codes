 import SimpleComponent from "./HOC/SimpleComponent";
 import withGreeting from "./HOC/HOC creation";

 const Xyz = withGreeting(SimpleComponent)
function App() {
    return (
      <div >
        <Xyz/>
      </div>
    );
  }
  
  export default App;
  