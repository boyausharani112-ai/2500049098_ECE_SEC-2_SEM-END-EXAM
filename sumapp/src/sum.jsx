import React, { useState } from 'react';

const Sum = () => {
  const [n, setN] = useState('');
  const [sum, setSum] = useState(null);

  const calculate = () => {
    let total = 0;

    for (let i = 1; i <= Number(n); i++) {
      total += i;
    }

    setSum(total);
  };

  return (
    <div>
      <h2>Sum of N Numbers</h2>

      <input
        type="number"
        value={n}
        onChange={(e) => setN(e.target.value)}
        placeholder="Enter a number"
      />

      <button onClick={calculate}>Calculate</button>

      {sum !== null && <h3>Sum is: {sum}</h3>}
    </div>
  );
};

export default Sum;