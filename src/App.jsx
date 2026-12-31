import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  const wordsCounter = (event) => {
    const value = event.target.value;
    // console.log(value);
    setText(value);
  };

  return (
    <>
      <main className="bg-sky-50 h-screen p-16 flex flex-col justify-center items-center">
        <h1 className="text-blue-950 text-8xl mb-16 font-extrabold tracking-tighter">
          Words Counter App
        </h1>
        {/*Main Div */}
        <div className="flex w-full items-stretch gap-4">
          {/* Text Area & Button Div */}
          <div className="w-[70%]">
            <div className="flex justify-between items-center px-5 py-4 border bg-white rounded-tr-3xl rounded-tl-xs">
              <p className="text-2xl font-medium">Write or paste your text</p>
              <button
                onClick={() => {
                  setText("");
                }}
                className="border-2 rounded-full font-medium py-2 px-5 hover:bg-amber-50 active:opacity-50"
              >
                Clear Text
              </button>
            </div>
            <div>
              <textarea
                value={text}
                className="h-100 w-full rounded-t-none border p-4 text-2xl rounded-b-xs bg-white text-black/75"
                type="text"
                onChange={wordsCounter}
              />
            </div>
            {/* Numbers showing div */}
          </div>
          <div className=" flex justify-center items-start flex-col gap-6 w-[30%] px-5 py-6 rounded-sm rounded-tr-3xl bg-blue-600">
            <div className="flex flex-col gap-1">
              <p className="text-9xl font-bold  text-amber-300">
                {text.length}
              </p>
              <p className="text-4xl font-semibold text-white">words</p>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-6xl font-bold text-white">
                {text === "" ? 0 : text.trim().split(" ").length}
              </p>
              <p className="text-xl font-semibold text-white">
                characters, spaces included
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
