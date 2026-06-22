import { Button } from 'react-bootstrap';

function Phone({ phone }) {
  const normalizedPhone = phone.replace(/\s+/g, '');

  return (
    <Button
      as="a"
      href={`tel:${normalizedPhone}`}
      variant="outline-success"
      className="button-outline"
    >
      Appeler
    </Button>
  );
}

export default Phone;
