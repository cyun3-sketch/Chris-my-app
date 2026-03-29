import { Card } from "react-bootstrap";

export default function PageHeader({ text, subtext }) {
  return (
    <>
      <Card className="bg-light mb-4 text-center ">
        <Card.Body>
          <h1 className="mb-2">{text}</h1>

          {subtext && (
            <p className="text-muted mb-0 text-center">
              {subtext}
            </p>
          )}
        </Card.Body>
      </Card>
    </>
  );
}
