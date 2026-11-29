import { createQuiz } from "./quiz.js";
import { resolvePageRoute } from "./page-route.js";
import { initializeSetManagement } from "./sets.js";

const route = resolvePageRoute(
  window.location.pathname
);

const quiz = createQuiz();
initializeSetManagement({
  route,
  onStartQuiz: quiz.start
});