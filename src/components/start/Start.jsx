import { useState } from "react";
import View from "./View";

const Start = () => {
  const AGE_LIMIT = 19;
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count - 1 < 0) {
      alert("меньше 0 уменьшать нельзя!");
      return;
    }
    setCount(count - 1);
  };

  return (
    <View
      count={count}
      increment={increment}
      decrement={decrement}
      showMessage={count >= AGE_LIMIT}
      text="Больше вашего возраста увеличивать нельзя!"
    />
  );
};

export default Start;
