import App from "./components/App/App";
import { Toaster } from "react-hot-toast";

function Root() {
  return (
    <>
      <App />
      <Toaster position="top-right" />
    </>
  );
}

export default Root;
