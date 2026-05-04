import Child from "./Child";

function Parent() {
  const name = "Ayush";
  const age = 19;
  const hobby = ["Coding", "Gaming",];

  return (
    <div>
      <h1>Parent Component</h1>
      <Child name={name} age={age} hobby={hobby} />
    </div>
  );
}

export default Parent;