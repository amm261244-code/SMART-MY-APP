import { useEffect, useState } from "react";
import { Plus, SquareMinus } from "lucide-react";
 
const APP01 = () => {
  const [count, setCount] = useState(0);
  const [count_odd, setCount_odd] = useState(0);
 
  const countadd = () => {
    setCount(count + 1);
  };
 
  const countminus = () => {
    setCount(count - 1);
  };
 
  useEffect(() => {
    console.log("Component mounted");
    return () => {
      console.log("Component unmounted");
    };
  }, []);
 
  useEffect(() => {
    if (count % 2 !== 0) {
      setCount_odd(count + count_odd);
    }
  }, [count]);
 
  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-2 gap-4 ">
        <div className="col-span-2 badge badge-primary badge-soft text-center ">
          {count.toLocaleString("en-US")}
        </div>{" "}
        <div className="col-span-2 badge badge-primary badge-soft text-center ">
          {count_odd.toLocaleString("en-US")}
        </div>
        <button onClick={countadd} className="btn btn-primary btn-sm">
          <Plus className="h-4 w-4" />
        </button>
        <button onClick={countminus} className="btn btn-primary btn-sm">
          <SquareMinus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
 
export default APP01;
 
 
 