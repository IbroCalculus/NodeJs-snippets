import http from "node:http";

const HOST = "127.0.0.1";
const PORT = 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  const url = new URL(req.url, `http://${HOST}`);

  // GET /
  if (req.method === "GET" && url.pathname === "/") {
    res.statusCode = 200;
    return res.end(JSON.stringify({ message: "Welcome!" }));
  }

  // GET /users
  if (req.method === "GET" && url.pathname === "/users") {
    res.statusCode = 200;
    return res.end(
      JSON.stringify([
        { id: 1, name: "Ibrahim" },
        { id: 2, name: "John" },
      ]),
    );
  }

  // GET /users/:id (Path parameter)
  if (req.method === "GET" && url.pathname.startsWith("/users/")) {
    const id = url.pathname.split("/")[2];

    res.statusCode = 200;
    return res.end(
      JSON.stringify({
        message: "User retrieved",
        userId: id,
      }),
    );
  }

  // GET /products?category=electronics (Query parameter)
  if (req.method === "GET" && url.pathname === "/products") {
    const category = url.searchParams.get("category");

    res.statusCode = 200;
    return res.end(
      JSON.stringify({
        message: "Products retrieved",
        category: category,
      }),
    );
  }

  // POST /users
  if (req.method === "POST" && url.pathname === "/users") {
    res.statusCode = 201;
    return res.end(JSON.stringify({ message: "User created!" }));
  }

  // 404 - Not Found
  res.statusCode = 404;
  res.end(JSON.stringify({ message: "Route not found" }));
});

server.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
