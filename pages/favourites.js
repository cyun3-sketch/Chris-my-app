// pages/favourites.js
import { useAtom } from "jotai";
import { favouritesAtom } from "../store";
import { Row, Col } from "react-bootstrap";
import PageHeader from "@/components/PageHeader";
import BookCard from "@/components/BookCard";

export default function Favourites() {
  const [favouritesList] = useAtom(favouritesAtom);

  // Prevent rendering anything while the favourites list is not yet loaded
  if (!favouritesList) return null;

  // Show "Nothing Here" only if the list is empty after loading
  if (favouritesList.length === 0) {
    return <PageHeader text="Nothing Here" subtext="Add a book" />;
  }

  return (
    <>
      <PageHeader text="Favourites" subtext="Your Favourite Books" />
      <Row className="gy-4">
        {favouritesList.map((workId) => (
          <Col lg={3} md={6} key={workId}>
            <BookCard workId={workId} />
          </Col>
        ))}
      </Row>
    </>
  );
}