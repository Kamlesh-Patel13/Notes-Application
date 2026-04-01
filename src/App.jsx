import React, { useEffect, useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const [search, setSearch] = useState("");
  
  const [task, setTask] = useState(() => {
  const savedTask = localStorage.getItem("task");
  return savedTask ? JSON.parse(savedTask) : [];
});

  const submitHandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];

    copyTask.push({ title, details });

    setTask(copyTask);

    setTitle("");
    setDetails("");
  };

  useEffect(() => {
    localStorage.setItem("task", JSON.stringify(task));
  }, [task]);

 

  const deleteNote = (idx) => {
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask);
  };

  
  return (
    <div className="h-screen w-100% bg-black flex">
      
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="text-white text-2xl  flex flex-col items-center gap-3.5 w-1/2 h-full"
        action=""
      >
       
          <img src="https://img.freepik.com/premium-vector/drawing-boy-with-pen-writing-kids-baby-illustration-vector-black-white-silhouette_585255-7863.jpg" alt="" className="h-22 w-25 absolute top-1 left-1 rounded-2xl"/>
        <h1 className="font-bold mt-5 text-2xl">Add Notes</h1>
       
        

        <input
          className="border-2 border-gray-200  w-[80%] mt-8 p-2.5 rounded-2xl"
          type="text"
          placeholder="Enter Topic"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />

        <textarea
          className="border-2 border-gray-200 w-[80%] h-[200px] p-2.5 mt-2.5 rounded-2xl "
          placeholder="Write here"
          name=""
          id=""
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        ></textarea>

        <button
          type="submit"
          className="bg-white text-black active:scale-95 w-[80%] mt-2.5 font-bold rounded-b-lg"
        >
          Add Notes
        </button>
      </form>

      <div className=" w-1/2 h-full border-2 border-l-white">
        <h1 className="text-white p-2.5 mt-4 text-2xl font-bold">Your Notes</h1>
        <div className="flex flex-wrap">
          {task.map(function (elem, idx) {
            return (
              <div className='h-52 w-44 bg-cover bg-[url("https://images.all-free-download.com/images/graphicwebp/note_pad_clip_art_25802.webp")] m-4 rounded-xl'>
                <div className="h-[70%] w-full">
                  <h3 className="mt-6 font-bold text-wrap text-lg p-2">{elem.title}</h3>
                  <p className="p-0.5 ml-2 text-gray-600 font-bold text-sm text-wrap">
                    {elem.details}
                  </p>
                </div>
                <div className="flex justify-center w-full items-end">
                  <button
                    className="bg-red-600 font-bold w-30 text-white p-0.5 rounded-sm active:bg-red-400 cursor-pointer"
                    onClick={() => {
                      deleteNote(idx);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
