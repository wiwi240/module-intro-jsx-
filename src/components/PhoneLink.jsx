import { Button } from 'react-bootstrap';

function PhoneLink({ phone }) {
  const normalizedPhone = phone.replace(/\s+/g, '');

  return (
    <Button as="a" href={`tel:${normalizedPhone}`} variant="outline-success">
      Appeler
    </Button>
  );
}

export default PhoneLink;
