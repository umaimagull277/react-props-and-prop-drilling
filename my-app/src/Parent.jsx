import { useState } from "react";
import Middle from "./Middle";

function Parent() {
  const [message, setMessage] = useState("Hello from Parent");

  return (
    <div>
      <h1>Parent Component</h1>
      <p>Message: {message}</p>

      <Middle message={message} setMessage={setMessage} />
    </div>
  );
}

export default Parent;
