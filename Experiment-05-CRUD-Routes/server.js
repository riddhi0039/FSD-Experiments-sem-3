import http from "node:http";

let students = [{ id: 1, name: "Aarav", age: 20 }];
let nextId = 2;

function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data, null, 2));
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch { reject(new Error("Invalid JSON body")); }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const parts = url.pathname.split("/").filter(Boolean);

  if (url.pathname === "/students" && req.method === "GET") return send(res, 200, students);

  if (url.pathname === "/students" && req.method === "POST") {
    try {
      const body = await readBody(req);
      if (!body.name || !Number.isInteger(Number(body.age)) || Number(body.age) < 1)
        return send(res, 400, { message: "name and a valid positive age are required" });
      const student = { id: nextId++, name: String(body.name), age: Number(body.age) };
      students.push(student);
      return send(res, 201, student);
    } catch (error) { return send(res, 400, { message: error.message }); }
  }

  if (parts[0] === "students" && parts.length === 2) {
    const id = Number(parts[1]);
    const index = students.findIndex(student => student.id === id);
    if (index === -1) return send(res, 404, { message: "Student not found" });

    if (req.method === "PUT") {
      try {
        const body = await readBody(req);
        students[index] = {
          ...students[index],
          ...(body.name ? { name: String(body.name) } : {}),
          ...(body.age !== undefined ? { age: Number(body.age) } : {})
        };
        if (!Number.isInteger(students[index].age) || students[index].age < 1)
          return send(res, 400, { message: "age must be a positive integer" });
        return send(res, 200, students[index]);
      } catch (error) { return send(res, 400, { message: error.message }); }
    }
    if (req.method === "DELETE") {
      const [deleted] = students.splice(index, 1);
      return send(res, 200, { message: "Student deleted", student: deleted });
    }
  }
  return send(res, 404, { message: "Route not found" });
});

server.listen(3001, () => console.log("CRUD server running at http://localhost:3001"));
