'use client';

import { useEffect, useState } from 'react';

export default function CurrencyConverter() {
  const [currencies, setCurrencies] = useState<{ [key: string]: string }>({});
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [amount, setAmount] = useState(1);
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCurrencies() {
      try {
        const res = await fetch('https://api.frankfurter.app/currencies');
        const data = await res.json();
        setCurrencies(data);
      } catch (err) {
        console.error('Error fetching currencies:', err);
        setError('Failed to load currencies.');
      }
    }
    fetchCurrencies();
  }, []);

  const convertCurrency = async () => {
    if (fromCurrency === toCurrency) {
      setResult(amount);
      return;
    }

    try {
      const res = await fetch(`https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurrency}&to=${toCurrency}`);
      const data = await res.json();
      setResult(data.rates[toCurrency]);
    } catch (err) {
      console.error('Error during conversion:', err);
      setError('Conversion failed.');
    }
  };

  return (
    <div style={{ marginTop: '2rem', padding: '1rem', border: '1px solid #ccc', borderRadius: '10px', display: 'inline-block' }}>
      <h2>Currency Converter</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {Object.keys(currencies).length === 0 ? (
        <p>Loading currencies...</p>
      ) : (
        <>
          <div style={{ marginBottom: '1rem' }}>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              style={{ marginRight: '1rem', padding: '0.3rem' }}
            />
            <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)} style={{ marginRight: '1rem' }}>
              {Object.entries(currencies).map(([code, name]) => (
                <option key={code} value={code}>
                  {code} - {name}
                </option>
              ))}
            </select>
            <span>to</span>
            <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)} style={{ marginLeft: '1rem' }}>
              {Object.entries(currencies).map(([code, name]) => (
                <option key={code} value={code}>
                  {code} - {name}
                </option>
              ))}
            </select>
          </div>
          <button onClick={convertCurrency} style={{ padding: '0.5rem 1rem', cursor: 'pointer' }}>
            Convert
          </button>

          {result !== null && (
            <p style={{ marginTop: '1rem', fontWeight: 'bold' }}>
              {amount} {fromCurrency} = {result.toFixed(2)} {toCurrency}
            </p>
          )}
        </>
      )}
    </div>
  );
}
