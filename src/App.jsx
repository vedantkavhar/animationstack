import React from "react";
import Scrollable from "./Scrollable";
import { PromoCardOne, PromoCardThree, PromoCardTwo } from "./ScrollCard";

function App() {

  return (
    <Scrollable>
      <PromoCardOne />
      <PromoCardTwo />
      <PromoCardThree />
    </Scrollable>
  );
}

export default App;