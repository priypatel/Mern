import { useEffect, useState } from "react";
import { fetchUsers } from "../services/userService";
import useDebounce from "../hooks/useDebounce";

export default function UserTable() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(5);

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search);

  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState("desc");

  const [totalPages, setTotalPages] = useState(1);

  const loadUsers = async () => {
    const data = await fetchUsers({
      page,
      limit,
      search: debouncedSearch,
      sortBy,
      sortOrder,
    });

    setUsers(data.data);
    setTotalPages(data.totalPages);
  };

  useEffect(() => {
    loadUsers();
  }, [page, debouncedSearch, sortBy, sortOrder]);

  const toggleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  return (
    <div style={{ width: "600px", margin: "20px auto" }}>
      <input
        type="text"
        placeholder="Search name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "100%", marginBottom: "12px" }}
      />

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th onClick={() => toggleSort("name")}>
              Name {sortBy === "name" ? `(${sortOrder})` : ""}
            </th>
            <th onClick={() => toggleSort("email")}>
              Email {sortBy === "email" ? `(${sortOrder})` : ""}
            </th>
            <th onClick={() => toggleSort("age")}>
              Age {sortBy === "age" ? `(${sortOrder})` : ""}
            </th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="3">No Data</td>
            </tr>
          ) : (
            users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.age}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div style={{ marginTop: "15px", textAlign: "center" }}>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          {page} / {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
