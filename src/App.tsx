import { Button } from "./components/Button"
import { Input } from "./components/Input"


function App() {
  return <div className="h-screen flex flex-col   items-center justify-center">
    <div className="space-y-2 w-72">
    <Input size="full" placeholder="Enter Username"/>
    <Input size="full" placeholder="Enter Password"/>
    <Button size="full" text="Sign Up" />
    </div>
  </div>
  
}

export default App
