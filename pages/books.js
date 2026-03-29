import { useRouter } from "next/router";
import useSWR from "swr";
import { useState, useEffect } from "react";
import PageHeader from "@/components/PageHeader";
import { Table, Pagination } from "react-bootstrap";

const fetcher = (url) => fetch(url).then((res) => res.json());

export default function Books() {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const [queryString, setQueryString] = useState("");

  // Build query string whenever router.query changes
  useEffect(() => {
    if (!router.isReady) return; // Wait until query is available

    const qParts = Object.entries(router.query).map(
      ([key, value]) => `${key}:${encodeURIComponent(value)}`
    );
    setQueryString(qParts.join(" AND "));
    setPage(1); // Reset page when query changes
  }, [router.query, router.isReady]);

  // Fetch data with SWR
  const { data, error } = useSWR(
    queryString
      ? `https://openlibrary.org/search.json?q=${queryString}&page=${page}&limit=10`
      : null,
    fetcher
  );

  if (error) return <div>Error loading results.</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <>
      <PageHeader
        text="Search Results"
        subtext={
          Object.entries(router.query)
            .map(([key, value]) => `${key}: ${value}`)
            .join(" | ")
        }
      />

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author(s)</th>
            <th>First Publish Year</th>
          </tr>
        </thead>
        <tbody>
          {data.docs.map((book) => (
             <tr key={book.key} onClick={() => router.push(book.key)}>
              <td>{book.title}</td>
              <td>{book.author_name?.join(", ") || "N/A"}</td>
              <td>{book.first_publish_year || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Pagination>
        <Pagination.Prev
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
        />
        <Pagination.Item active>{page}</Pagination.Item>
        <Pagination.Next
          onClick={() => setPage((prev) => prev + 1)}
          disabled={data.docs.length === 0}
        />
      </Pagination>
    </>
  );
}