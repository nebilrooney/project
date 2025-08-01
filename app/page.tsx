import CurrencyConverter from './components/CurrencyConverter';

export default function Home() {
  return (
    <main style={{ textAlign: 'center', padding: '2rem' }}>
      <h1>Welcome to Dynamic Currency Converter</h1>
      <CurrencyConverter />
      <footer style={{ marginTop: '2rem', fontSize: '0.9rem', color: '#666' }}>
        © 2025 Dynamic Currency Converter. All rights reserved.
      </footer>
    </main>
  );
}

