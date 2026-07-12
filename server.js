const http = require("http");

let tasks = [
  {
    id: 1,
    title: "Learn Node.js",
    completed: false,
  },
];

const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  // GET all tasks
  if (url === "/tasks" && method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(tasks));
  }

  // GET one task
  else if (url.startsWith("/tasks/") && method === "GET") {
    const id = parseInt(url.split("/")[2]);

    const task = tasks.find((t) => t.id === id);

    if (task) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(task));
    } else {
      res.writeHead(404);
      res.end("Task not found");
    }
  }

  // POST create task
  else if (url === "/tasks" && method === "POST") {
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const data = JSON.parse(body);

      const newTask = {
        id: tasks.length + 1,
        title: data.title,
        completed: false,
      };

      tasks.push(newTask);

      res.writeHead(201, {
        "Content-Type": "application/json",
      });

      res.end(JSON.stringify(newTask));
    });
  }

  // PUT update task
  else if (url.startsWith("/tasks/") && method === "PUT") {
    const id = parseInt(url.split("/")[2]);

    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const data = JSON.parse(body);

      const task = tasks.find((t) => t.id === id);

      if (task) {
        task.completed = data.completed;

        res.writeHead(200, {
          "Content-Type": "application/json",
        });

        res.end(JSON.stringify(task));
      } else {
        res.writeHead(404);
        res.end("Task not found");
      }
    });
  }

  // DELETE task
  else if (url.startsWith("/tasks/") && method === "DELETE") {
    const id = parseInt(url.split("/")[2]);

    tasks = tasks.filter((t) => t.id !== id);

    res.writeHead(200);
    res.end("Task deleted");
  }

  // Route not found
  else {
    res.writeHead(404);
    res.end("Route not found");
  }
});

server.listen(3000, () => {
  console.log("Server running on port 3000");
});