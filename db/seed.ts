import { getDb } from "../lib/db";

const db = getDb();
db.exec("DELETE FROM notes; DELETE FROM users;");

const insertUser = db.prepare("INSERT INTO users (email, name) VALUES (?, ?)");
const insertNote = db.prepare(
  "INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)"
);

const u1 = insertUser.run("ana@example.com", "Ana Lopez").lastInsertRowid;
const u2 = insertUser.run("ben@example.com", "Ben Smith").lastInsertRowid;

insertNote.run(u1, "Groceries", "milk, bread, eggs");
insertNote.run(u1, "Book ideas", "Read Sapiens. Finish Atomic Habits.");
insertNote.run(u2, "Trip notes", "Pack passport. Confirm hotel.");
insertNote.run(u2, "Project todo", "Refactor auth module. Add tests.");

console.log("Seeded 2 users + 4 notes.");
