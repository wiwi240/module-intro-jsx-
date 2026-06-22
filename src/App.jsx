import { useState } from 'react';
import { Container } from 'react-bootstrap';
import Customers from './components/Customers';

function App() {
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  return (
    <main className="app-shell">
      <Container className="py-4 py-md-5">
        <header className="mb-4">
          <p className="eyebrow">Merchant Contact</p>
          <h1 className="display-6 fw-bold mb-3">Profils clients</h1>
          <p className="lead text-secondary mb-0 app-intro">
            Une centaine de clients affiches sous forme de cartes, avec actions
            rapides et details au clic.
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
