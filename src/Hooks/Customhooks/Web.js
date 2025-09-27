import { useState } from "react";

function useAdd(initialA = 0, initialB = 0) {
  const [a, setA] = useState(initialA);
  const [b, setB] = useState(initialB);

  const sum = a + b;

  return { a, setA, b, setB, sum };
}

export default useAdd;