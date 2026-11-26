# Sociao — AI Prompt History

## 1. Application Planning

**Prompt:**

Analyze the Sociao assignment and help me plan the application using React, Express and SQLite.

Before writing code, propose the folder structure, database schema, API endpoints and implementation order. Prioritize authentication, database-backed feed and likes.

## 2. Database Setup

**Prompt:**

Create the SQLite database schema for users, posts and likes.

Use foreign keys and a unique constraint on (user_id, post_id) to prevent duplicate likes. Create a seed script with at least 5 users and 10 posts.

Explain the files created and how to verify the database.

## 3. Authentication

**Prompt:**

Implement signup, login and logout using Express and SQLite.

Hash passwords using bcrypt. Protect the feed and profile routes. Do not return password hashes in API responses. Validate inputs and handle duplicate emails.

Explain the authentication flow.

## 4. Home Feed

**Prompt:**

Implement the home feed using the Express API and SQLite.

Fetch posts with author information, like count and current user's liked status. Do not use hardcoded frontend posts.

Add loading, empty and error states.

## 5. Like and Unlike

**Prompt:**

Implement like and unlike functionality.

Save likes in the database, prevent duplicate likes and ensure the like count remains correct after refresh.

Explain how to test the feature.

## 6. Testing and Debugging

**Prompt:**

Review the current implementation for bugs and security issues.

Check authentication, database queries, duplicate likes and frontend API integration. Identify problems before suggesting fixes.

## 7. Final Review

**Prompt:**

Review the completed Sociao application against the assignment requirements.

List what is working, what is incomplete, known bugs and instructions for running the application.