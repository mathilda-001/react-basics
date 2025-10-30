import UserProfile from "./components/UserProfile";
import UserProfileTwo from "./components/UserProfileTwo";
import UserProfileThree from "./components/UserProfileThree";
import UserProfileFour from "./components/UserProfileFour";
import StudentList from "./components/StudentList";
import StudentListTwo from "./components/StudentListTwo";
import ReactEvent from "./components/ReactEvent";
import ConditionRendering from "./components/ConditionRendering";
import LogicalOperator from "./components/LogicalOperator";
import TenaryOperator from "./components/TenaryOperator";
import ReactState from "./components/ReactState";
import ReactForm from "./components/ReactForm";
import CssModule from "./components/cssmodules/CssModule";
import ReactUseEffect from "./components/ReactUseEffect";
import FormHook from "./components/react-hook-form/FormHook";
import User from "./components/User";
import FetchingApi from "./components/fetching-api/FetchingApi";
import UsingAsynAwait from "./components/fetching-api/UsingAsynAwait";

function App() {
  const name = "Gladys";
  const user = {
    name: "Mathilda",
    age: 50,
    location: "lekki",
  };

  return (
    <>
      <h1>React component React Props</h1>
      <section className="props">
        <UserProfile name="Gladys" age={50} location="Ikeja" />
      </section>

      <h1>Object Props</h1>
      <section className="props">
        <UserProfileTwo userInfo={user} />
      </section>

      <h1>Destructuring props</h1>
      <section className="props">
        <UserProfileThree name="Gladys" age={50} location="Ikeja" />
      </section>

      <h1>Destructuring ...rest (spread notation)</h1>
      <section className="props">
        <UserProfileFour
          name="Gladys"
          age={50}
          location="Ikeja"
          gender="female"
        />
      </section>

      <h1>React list</h1>
      <section className="props">
        <StudentList />
      </section>

      <h1>Destructuring list</h1>
      <section className="props">
        <StudentListTwo />
      </section>

      <h1>React Event</h1>
      <section className="props">
        <ReactEvent />
      </section>

      <h1>Conditional Rendering</h1>
      <section className="props">
        <ConditionRendering isLoggedIn={true} />
      </section>

      <h1>Logical  Operator</h1>
      <section className="props">
        <logicalOperator brand="" name = "Iphone 14 Pro Max" />
      </section>

      <h1>Tenary Operator</h1>
      <section className="props">
        <TenaryOperator isGoal={false}/>
      </section>

      <h1>React State</h1>
      <section className="props">
        <ReactState/>
      </section>

      <h1>React Form</h1>
      <section className="props">
        <ReactForm/>
      </section>

      <h1>Css Module</h1>
      <section className="props">
        <CssModule/>
      </section>

      <h1>React UseEffect</h1>
      <section className="props">
        <ReactUseEffect/>
      </section>

      <h1>React Hook Form</h1>
      <section className="props">
        <FormHook/>
      </section>
      
      <h1>React Context</h1>
      <section className="props">
        <User/>
      </section>

      <h1>Fetching API</h1>
      <section className="props">
        <FetchingApi/>
      </section>

      <h1>Using Asyn Wait</h1>
      <section className="props">
        <UsingAsynAwait/>
      </section>
       
    
    </>

  );
}

export default App;