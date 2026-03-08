import { RouterProvider } from "react-router-dom";
import { ToastProvider } from "harmony-react-ui";
import { router } from "./router/router";

function App() {
  return (
    <ToastProvider>
      <RouterProvider router={router} />
    </ToastProvider>
  );
}

export default App;
