import { ToastProvider } from "./context/ToastProvider";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <ToastProvider>
      <HomePage />
    </ToastProvider>
  );
}

export default App;
