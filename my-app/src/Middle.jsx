import Child from "./Child";

function Middle({ message, setMessage }) {
  return (
    <div>
      <h2>Middle Component</h2>

      <Child message={message} setMessage={setMessage} />
    </div>
  );
}

export default Middle;
