import { useState, useEffect } from "react";
import "./header.css";

export let Header = ({ Islogged, setIslogged }) => {
  let [time, settime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      settime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-between p-2 bg-red-500 h-15 ">
      <div>
        <p>{time.toDateString() + " " + time.toLocaleTimeString() + " "} </p>
      </div>

      <div>
        {/* <div className="flex items-center rounded-full bg-fuchsia-600 p-2 relative">
                <img src="#" alt="#" />
                <button>user name</button>

                <div className="hidden flex-col gap-2 p-2 absolute top-full bg-amber-400 w-25">
                    <div>info</div>
                    <div>setting</div>
                    <div>log out</div>
                </div>

            </div> */}
        <button
          className="bg-sky-500 border border-gray-400 flex items-center justify-center p-2 rounded-xl text-white capitalize text-lg font-semibold cursor-pointer"
          onClick={() => setIslogged(!Islogged)}
        >
          log out
        </button>
      </div>
    </div>
  );
};
