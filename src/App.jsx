import Footer from "./Footer"
import Header from "./header"
import Hero from "./Hero"
import Insight from "./Insight"
import Managment from "./Managment"
import Solutions from "./Solutions"
import Studies from "./Studies"
import Workflow from "./Workflow"

const App = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <Solutions/>
      <Managment/>
      <Workflow/>
      <Studies/>
      <Insight/>
      <Footer/>
    </div>
  )
}

export default App