import Card from "./Componets/Card.jsx";

function App() {
  return (
    <div>
      <header>
        <nav>
          <a href="#main">Home</a>
          <a href="#details">Details</a>
          <a href="#speaker">Speaker</a>
          <a href="">Schedule</a>
          <a href="">Register</a>
        </nav>
      </header>

      <div id="main">
        <h1>Title</h1>
        <p>Bio of the title</p>
        <p>Description goes here</p>
        <p>Date:</p>
        <p>Time:</p>
        <p>Venue:Mangalore</p>
        <button>Register</button>
      </div>

      <div id="details">
        <h2>Event details</h2>
        <p>Desciption</p>
        <p>Date:</p>
        <p>Time:</p>
        <p>venue:Mangalore</p>
      </div>

      <div id="speaker">
        <h2>Speakers</h2>
        <Card title="speaker 1" Descreption="bio"/>
        <Card title="speaker 2" Descreption="bio"/>
      </div>

    </div>
  )
}

export default App;