import axios from "axios";

const API_URL = "http://localhost:5000/api/users";

export const fetchUsers = async ({
  page,
  limit,
  search,
  sortBy,
  sortOrder,
}) => {
  const res = await axios.get(API_URL, {
    params: { page, limit, search, sortBy, sortOrder },
  });
  return res.data;
};
