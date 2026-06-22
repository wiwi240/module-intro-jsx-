import { Button, ButtonGroup, Card } from 'react-bootstrap';
import Email from './Email';
import Phone from './Phone';

function Customer({ data, isSelected, onSelect }) {
  const { firstName, lastName, avatar, phone } = data;

  return (
    <Card
      className={`h-100 shadow-sm customer-card ${
        isSelected ? 'customer-card-selected' : ''
      }`}
    >
      <Card.Img
        variant="top"
        src={avatar}
        alt={`Portrait de ${firstName} ${lastName}`}
        className="customer-card-image"
      />
      <span className="customer-card-accent" aria-hidden="true" />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="mb-0">
          {firstName} {lastName}
        </Card.Title>

        <ButtonGroup vertical className="mt-auto gap-2">
          <Email firstName={firstName} lastName={lastName} />
          <Phone phone={phone} />
          <Button variant="dark" className="button-cta" onClick={onSelect}>
            Afficher les details
          </Button>
        </ButtonGroup>
      </Card.Body>
    </Card>
  );
}

export default Customer;
