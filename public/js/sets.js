import { api, showError } from "./api.js";

const managementScreen = document.querySelector("#management-screen");
const setsListScreen = document.querySelector("#sets-list-screen");
const setForm = document.querySelector("#set-form");
const setList = document.querySelector("#set-list");
const setsListError = document.querySelector("#sets-list-error");
const setEditor = document.querySelector("#set-editor");
const setContent = document.querySelector("#set-content");
const setLoading = document.querySelector("#set-loading");
const setError = document.querySelector("#set-error");
const editorTitle = document.querySelector("#editor-title");
const editSetForm = document.querySelector("#edit-set-form");
const editSetTitle = document.querySelector("#edit-set-title");
const editSetLanguage = document.querySelector("#edit-set-language");
const deleteSetButton = document.querySelector("#delete-set");
const questionForm = document.querySelector("#question-form");
const questionPrompt = document.querySelector("#question-prompt");
const questionAnswer = document.querySelector("#question-answer");
const questionSubmit = document.querySelector("#question-submit");
const cancelQuestion = document.querySelector("#cancel-question");
const questionList = document.querySelector("#question-list");
const startQuizButton = document.querySelector("#start-quiz");

let selectedSet = null;
let editingQuestionId = null;

async function loadSets() {
  setsListError.hidden = true;
  setsListError.textContent = "";

  try {
    const sets = await api("/api/sets");
    setList.replaceChildren();

    if (sets.length === 0) {
      setList.textContent = "No sets created yet.";
      return;
    }

    for (const set of sets) {
      const card = document.createElement("div");
      card.className = "set-card";

      const title = document.createElement("strong");
      title.textContent = set.title;

      const details = document.createElement("span");
      details.textContent =
        `${set.language} • ${set.questionCount} question(s)`;

      const manageLink = document.createElement("a");
      manageLink.href = `/sets/${encodeURIComponent(set.id)}`;
      manageLink.textContent = "Manage";

      card.append(title, details, manageLink);
      setList.appendChild(card);
    }
  } catch (error) {
    setList.replaceChildren();
    setsListError.textContent = error.message;
    setsListError.hidden = false;
  }
}

async function selectSet(setId) {
  selectedSet = null;
  editorTitle.textContent = "Set details";
  setContent.hidden = true;
  setLoading.textContent = "Loading set...";
  setLoading.hidden = false;
  setError.textContent = "";
  setError.hidden = true;
  questionList.replaceChildren();

  try {
    selectedSet = await api(
      `/api/sets/${encodeURIComponent(setId)}`
    );

    editorTitle.textContent = `Manage: ${selectedSet.title}`;
    editSetTitle.value = selectedSet.title;
    editSetLanguage.value = selectedSet.language;

    resetQuestionForm();
    renderQuestions();
    setLoading.hidden = true;
    setContent.hidden = false;
  } catch (error) {
    setLoading.hidden = true;
    editorTitle.textContent = "Set unavailable";
    setError.textContent = error.message;
    setError.hidden = false;
  }
}

function renderQuestions() {
  questionList.replaceChildren();

  if (selectedSet.questions.length === 0) {
    questionList.textContent = "No questions in this set.";
    return;
  }

  for (const question of selectedSet.questions) {
    const item = document.createElement("div");
    item.className = "question-card";

    const prompt = document.createElement("p");
    prompt.textContent = question.prompt;

    const answer = document.createElement("code");
    answer.textContent = question.answer;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => editQuestion(question));

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "danger";
    deleteButton.addEventListener("click", () => deleteQuestion(question.id));

    item.append(prompt, answer, editButton, deleteButton);
    questionList.appendChild(item);
  }
}

function editQuestion(question) {
  editingQuestionId = question.id;
  questionPrompt.value = question.prompt;
  questionAnswer.value = question.answer;
  questionSubmit.textContent = "Save Question";
  cancelQuestion.hidden = false;
}

function resetQuestionForm() {
  editingQuestionId = null;
  questionForm.reset();
  questionSubmit.textContent = "Add Question";
  cancelQuestion.hidden = true;
}

async function deleteQuestion(questionId) {
  if (!confirm("Delete this question?")) {
    return;
  }

  try {
    await api(
      `/api/sets/${selectedSet.id}/questions/${questionId}`,
      { method: "DELETE" }
    );
    await selectSet(selectedSet.id);
  } catch (error) {
    showError(error);
  }
}

export async function initializeSetManagement({
  route,
  onStartQuiz
}) {
  document.querySelector("#export-set").addEventListener("click", () => {
    if (selectedSet) {
      window.location.href =
        `/api/sets/${encodeURIComponent(selectedSet.id)}/export`;
    }
  });

  document.querySelector("#export-quizzes").addEventListener("click", () => {
    if (selectedSet) {
      window.location.href =
        `/api/sets/${encodeURIComponent(selectedSet.id)}/export`;
    }
  });

  setForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
      const title = document.querySelector("#set-title").value;
      const language = document.querySelector("#set-language").value;

      await api("/api/sets", {
        method: "POST",
        body: JSON.stringify({ title, language })
      });

      setForm.reset();
      await loadSets();
    } catch (error) {
      showError(error);
    }
  });

  editSetForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
      await api(`/api/sets/${selectedSet.id}`, {
        method: "PUT",
        body: JSON.stringify({
          title: editSetTitle.value,
          language: editSetLanguage.value
        })
      });

      await loadSets();
      await selectSet(selectedSet.id);
    } catch (error) {
      showError(error);
    }
  });

  deleteSetButton.addEventListener("click", async () => {
    if (!confirm(`Delete "${selectedSet.title}"?`)) {
      return;
    }

    try {
      await api(`/api/sets/${selectedSet.id}`, { method: "DELETE" });
      selectedSet = null;
      window.location.assign("/");
    } catch (error) {
      showError(error);
    }
  });

  questionForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
      const payload = {
        prompt: questionPrompt.value,
        answer: questionAnswer.value
      };

      if (editingQuestionId) {
        await api(
          `/api/sets/${selectedSet.id}/questions/${editingQuestionId}`,
          {
            method: "PUT",
            body: JSON.stringify(payload)
          }
        );
      } else {
        await api(`/api/sets/${selectedSet.id}/questions`, {
          method: "POST",
          body: JSON.stringify(payload)
        });
      }

      await selectSet(selectedSet.id);
    } catch (error) {
      showError(error);
    }
  });

  cancelQuestion.addEventListener("click", resetQuestionForm);

  startQuizButton.addEventListener("click", () => {
    if (!selectedSet || selectedSet.questions.length === 0) {
      alert("Add at least one question before starting.");
      return;
    }

    onStartQuiz(selectedSet);
  });

  managementScreen.hidden = false;
  setsListScreen.hidden = true;
  setEditor.hidden = true;
  setContent.hidden = true;
  setLoading.hidden = true;
  setError.hidden = true;
  document.querySelector("#quiz-screen").hidden = true;
  document.querySelector("#results").hidden = true;

  if (route.type === "list") {
    selectedSet = null;
    setsListScreen.hidden = false;
    await loadSets();
    return;
  }

  setEditor.hidden = false;

  if (route.type === "set") {
    await selectSet(route.setId);
    return;
  }

  editorTitle.textContent = "Page not found";
  setError.textContent = "Page not found.";
  setError.hidden = false;
}
