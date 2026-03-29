import useSWR from "swr";
import { Card, Button } from "react-bootstrap";
import Link from "next/link";
import Error from "next/error";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function BookCard({ workId }) {
  const { data, error } = useSWR(`https://openlibrary.org/works/${workId}.json`, fetcher);

  if (error || !data) {
    return <Error statusCode={404} />;
  }

  return (
    <Card className="h-100">
      <Card.Img
        variant="top"
        onError={(event) => {
          event.target.onerror = null;
          event.target.src = "https://placehold.co/200x300?text=Cover+Not+Available";
        }}
        className="img-fluid"
        src={`https://covers.openlibrary.org/b/id/${data.covers?.[0]}-M.jpg`}
        alt="Cover Image"
      />
      <Card.Body>
        <Card.Title>{data.title || ""}</Card.Title>
        <Card.Text> Publication date: {data.first_publish_date || "N/A"}</Card.Text>
        <Link href={`/works/${workId}`} passHref legacyBehavior>
          <Button variant="primary">View Details</Button>
        </Link>
      </Card.Body>
    </Card>
  );
}