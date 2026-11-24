
# Typed Quiz App

Typed Quiz is a browser-based study app for practicing programming language syntax through custom, typed-answer quizzes. Create a set for a topic or chapter, add questions with the code you want to remember, and test yourself by typing each answer.

Each quiz presents questions in a randomized order and checks typed responses against the expected answer. You receive immediate correct-or-incorrect feedback, see your final score, and have completed attempts saved for later use. Quiz sets can be edited or deleted at any time, and individual sets can be exported as text for printing or offline review.

## What You Can Do

- Create, rename, and organize programming quiz sets.
- Add, edit, and remove code-answer questions.
- Practice with randomized questions and keyboard-friendly answer entry.
- Check responses immediately and review the expected answer after a miss.
- View a final score and keep completed quiz attempts.
- Export a quiz set as a `.txt`-ready text file.

---

## Install Dependencies

In the command terminal, run:

```bash
npm install
```
---

## Start the app:

To run a local instance, run the following in the terminal from the root directory:

```bash
npm start
```

## Project structure

- `server.js` starts the HTTP server.
- `src/app.js` configures Express and connects routes, services, and storage.
- `src/routes/` defines the HTTP endpoints.
- `src/services/` contains quiz, set, attempt, and export operations.
- `src/repositories/` contains JSON file persistence.
- `public/js/` separates API helpers, set management, and quiz-taking UI.
- `data/quizzes.json` stores quiz sets and attempts.

Run the automated tests with:

```bash
npm test
```

## Screenshots

![Sample Question 1](screenshots/image-1.png)

![Sample Question 2](screenshots/image-2.png)

![Main View](screenshots/image-3.png)

![Add Questions](screenshots/image-5.png)

![Export Questions to .txt file](screenshots/image-4.png)