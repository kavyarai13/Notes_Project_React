import React from "react";
import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [tasks, setTasks] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTasks = [...tasks];
    copyTasks.push({ title, details });
    setTasks(copyTasks);

    setTitle("");
    setDetails("");
  };

  const deleteHandler = (idx) => {
    const copyTasks = [...tasks];
    copyTasks.splice(idx, 1);
    setTasks(copyTasks);
  };

  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex gap-4 lg:w-1/2  items-start flex-col  p-10 "
      >
        <h1 className="text-3xl font-bold">Add Notes</h1>

        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 py-2 w-full border-2 outline-none rounded"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <textarea
          placeholder=" Enter write Details "
          className="px-5 py-2 w-full border-2 rounded"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />
        <button className="bg-white text-black px-5 py-2 w-full rounded">
          Add Note
        </button>
      </form>
      <div className=" lg:w-1/2 lg:border-2 p-10">
        <h1 className="text-3xl font-bold">Recent Notes</h1>
        <div className="flex gap-2 items-start justify-start flex-wrap mt-5 h-full overflow-auto">
          {tasks.map(function (elem, idx) {
            return (
              <div
                key={idx}
                className="min-h-52 w-44 rounded-xl bg-[size:100%_100%] bg-gray-500 bg-no-repeat  p-5 pb-4 flex flex-col justify-between bg-[url('https://imgs.search.brave.com/OJ0FXu0VLp_anEsXnU0xXbFfpl4OoCX44gz-Bge3fxQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNDEv/MzMxLzU3MC9zbWFs/bC90aGlzLWlzLWEt/bWVt/by1wYWQteW91/LWNhbi11c2UtZm9y/LW5vdGVzLXBuZy5w/bmc')]"
              >
                <div className="pt-2 ">
                  <h3 className="leading-tight text-xl font-bold break-words">{elem.title}</h3>
                  <p className="mt-2 leading-tight text-gray-700 text-sm break-words">
                    {elem.details}
                  </p>
                </div>
                <button
                  onClick={() => deleteHandler(idx)}
                  className="mt-4 self-end text-xs bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-2 rounded cursor-pointer transition-colors"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
