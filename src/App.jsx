import { useState } from 'react';
import { Container } from 'react-bootstrap';
import Customers from './components/Customers';

function App() {
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  return (
    <main className="app-shell">
      <div className="app-shell-glow app-shell-glow-left" aria-hidden="true" />
      <div className="app-shell-glow app-shell-glow-right" aria-hidden="true" />
      <Container className="py-4 py-md-5 app-container">
        <header className="mb-4 app-header">
          <p className="eyebrow">Merchant Contact</p>
          <h1 className="app-title mb-3">Profils clients</h1>
          <p className="lead mb-0 app-intro">
            Une centaine de clients affiches sous forme de cartes, avec un
            affichage detaille au clic.
          </p>
        </header>

        <Customers
          selectedCustomer={selectedCustomer}
          onSelectCustomer={setSelectedCustomer}
        />
      </Container>
    </main>
  );
}

export default App;
