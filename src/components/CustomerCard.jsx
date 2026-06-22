import { Button, ButtonGroup, Card } from 'react-bootstrap';
import EmailLink from './EmailLink';
import PhoneLink from './PhoneLink';

function CustomerCard({ customer, isSelected, onSelect }) {
  const { firstName, lastName, avatar, email, phone } = customer;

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
      <Card.Body className="d-flex flex-column">
        <Card.Title className="mb-1">
          {firstName} {lastName}
        </Card.Title>
        <Card.Text className="text-secondary small mb-3">
          Client premium
        </Card.Text>

        <ButtonGroup vertical className="mt-auto gap-2">
          <EmailLink email={email} />
          <PhoneLink phone={phone} />
          <Button variant="dark" onClick={onSelect}>
            Afficher les details
          </Button>
        </ButtonGroup>
      </Card.Body>
    </Card>
  );
}

export default CustomerCard;
