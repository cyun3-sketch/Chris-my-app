import { getToken } from "./authenticate";

// GET /favourites
export async function getFavourites() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites`, {
    method: "GET",
    headers: {
      Authorization: `JWT ${getToken()}`
    }
  });

  if (res.status === 200) {
    return res.json();
  } else {
    return [];
  }
}

// PUT /favourites/:id
export async function addToFavourites(id) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `JWT ${getToken()}`
    }
  });

  if (res.status === 200) {
    return res.json();
  } else {
    return [];
  }
}

// DELETE /favourites/:id
export async function removeFromFavourites(id) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `JWT ${getToken()}`
    }
  });

  if (res.status === 200) {
    return res.json();
  } else {
    return [];
  }
}