
import db from "./config/database.js";

console.log("\n--- USERS ---");
console.table(
  db.prepare(`
    SELECT id, username, email
    FROM users
  `).all()
);

console.log("\n--- POSTS ---");
console.table(
  db.prepare(`
    SELECT id, user_id, caption
    FROM posts
  `).all()
);

console.log("\n--- DATABASE COUNTS ---");
console.log({
  users: db.prepare("SELECT COUNT(*) AS count FROM users").get().count,
  posts: db.prepare("SELECT COUNT(*) AS count FROM posts").get().count,
  likes: db.prepare("SELECT COUNT(*) AS count FROM likes").get().count
});
console.log("\n--- LIKES ---");

console.table(
  db.prepare(`
    SELECT user_id, post_id, created_at
    FROM likes
  `).all()
);

db.close();
