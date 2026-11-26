
import bcrypt from "bcryptjs";
import db from "./config/database.js";

const users = [
  {
    id: 1,
    username: "alex",
    email: "alex@example.com",
    bio: "Photography and travel lover."
  },
  {
    id: 2,
    username: "sophia",
    email: "sophia@example.com",
    bio: "Creating beautiful moments."
  },
  {
    id: 3,
    username: "daniel",
    email: "daniel@example.com",
    bio: "Tech enthusiast and creator."
  },
  {
    id: 4,
    username: "emma",
    email: "emma@example.com",
    bio: "Coffee, books and adventures."
  },
  {
    id: 5,
    username: "oliver",
    email: "oliver@example.com",
    bio: "Living life one day at a time."
  }
];

const posts = [
  { id: 1, user_id: 1, caption: "Beautiful morning! ☀️", image_url: "https://picsum.photos/seed/sociao1/600/600" },
  { id: 2, user_id: 2, caption: "Finding beauty in little things.", image_url: "https://picsum.photos/seed/sociao2/600/600" },
  { id: 3, user_id: 3, caption: "Building something new today!", image_url: "https://picsum.photos/seed/sociao3/600/600" },
  { id: 4, user_id: 4, caption: "Coffee makes everything better ☕", image_url: "https://picsum.photos/seed/sociao4/600/600" },
  { id: 5, user_id: 5, caption: "Weekend adventures!", image_url: "https://picsum.photos/seed/sociao5/600/600" },
  { id: 6, user_id: 1, caption: "Exploring new places 🌍", image_url: "https://picsum.photos/seed/sociao6/600/600" },
  { id: 7, user_id: 2, caption: "A little inspiration for today.", image_url: "https://picsum.photos/seed/sociao7/600/600" },
  { id: 8, user_id: 3, caption: "Learning something new every day.", image_url: "https://picsum.photos/seed/sociao8/600/600" },
  { id: 9, user_id: 4, caption: "Good vibes only! ✨", image_url: "https://picsum.photos/seed/sociao9/600/600" },
  { id: 10, user_id: 5, caption: "Enjoying the little moments.", image_url: "https://picsum.photos/seed/sociao10/600/600" }
];

const insertUser = db.prepare(`
  INSERT OR IGNORE INTO users
  (id, username, email, password_hash, bio)
  VALUES (?, ?, ?, ?, ?)
`);

const insertPost = db.prepare(`
  INSERT OR IGNORE INTO posts
  (id, user_id, caption, image_url)
  VALUES (?, ?, ?, ?)
`);

const seed = db.transaction(() => {
  const passwordHash = bcrypt.hashSync("Sociao@123", 10);

  for (const user of users) {
    insertUser.run(
      user.id,
      user.username,
      user.email,
      passwordHash,
      user.bio
    );
  }

  for (const post of posts) {
    insertPost.run(
      post.id,
      post.user_id,
      post.caption,
      post.image_url
    );
  }
});

seed();

console.log("Seed data inserted successfully!");
console.log("Users:", db.prepare("SELECT COUNT(*) AS count FROM users").get().count);
console.log("Posts:", db.prepare("SELECT COUNT(*) AS count FROM posts").get().count);

db.close();
