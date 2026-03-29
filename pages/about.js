import Link from "next/link";
import { Card } from "react-bootstrap";
import BookDetails from "@/components/BookDetails";
import PageHeader from "@/components/PageHeader";


export async function getStaticProps() {
  const res = await fetch("https://openlibrary.org/books/OL66554W.json");
  const data = await res.json();

  return {
    props: {
      book: data
    }
  };
}

export default function About({book}) {
  return (
    <>
      <PageHeader text="About the Developer" subtext="Chris Yun" />

      <Card>
        <Card.Body>

          <p>
            Hi, my name is Chris Yun. I am a Seneca College student currently
            studying Computer Programming. I am currently attending Web
            Programming for Apps and Services as part of my professional option.
            I enjoy learning how to structure applications using reusable
            components and working with external APIs to display real-world data
            in a clean and user-friendly way.
          </p>

          <p>
            The book I chose is <strong>Pride and Prejudice</strong> by Jane
            Austen, a novel famous for its witty heroine, romantic tension, and
            clever commentary on social expectations. The story follows Elizabeth
            Bennet as she navigates family pressure, love, and misunderstandings.
            Her relationship with Mr. Darcy challenges both of them to overcome
            pride and learn to see each other more clearly, while the Bennet
            family’s struggle for financial stability highlights the social
            pressures of the time.
          </p>

           <p>
            For additional information and to view the book cover, please visit the{" "}
            <Link href="https://openlibrary.org/books/OL37265290M" target="_blank">
            Open Library
             </Link>{" "}
              page.
          </p>

          <br />

          <BookDetails book={book} workId="OL66554W" showFavouriteBtn={false} />
        </Card.Body>
      </Card>
    </>
  );
}
