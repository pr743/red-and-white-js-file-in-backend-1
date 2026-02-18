const express = require("express");
const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

let todo = [
  { title: "Learn Node.js", 
    completed: false 
},
  {
    title: "Learn Express.js",
    completed: false,
  },
  {
    title: "Learn EJS",
    completed: false,
  },
];

app.get("/", (req, res) => {
  res.render("index", { todo });
});

app.post("/add", (req, res) => {
  const title = req.body.title;

  if (title && title.trim() !== "") {
    todo.push({ title, completed: false });
  }

  res.redirect("/");
});



app.get("/edit/:id", (req, res) => {
  const id = req.params.id;
  res.render("edit", { item: todo[id], id });
});

app.post("/update/:id", (req, res) => {
  const id = req.params.id;
  todo[id].title = req.body.title;
  res.redirect("/");
});

app.get("/delete/:id", (req, res) => {
  const id = req.params.id;
  todo.splice(id, 1);
  res.redirect("/");
});

app.get("/toggle/:id", (req, res) => {
  const id = req.params.id;
  todo[id].completed = !todo[id].completed;
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
