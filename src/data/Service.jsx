const API_URL = "https://jsonplaceholder.typicode.com/posts";

export const getPosts = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const getUser = () => {
  return JSON.parse(localStorage.getItem("users") || "[]");
};
