# Nafis Abdullah Chowdhury: Portfolio

My personal portfolio website, built for the STEM205 Introduction to Programming final project.

**Live site:** https://9afiss.github.io/

## What's on the site

- **About:** who I am and my academic and career interests
- **Projects:** my Bowling Speed Meter web app and my earlier websites, with live demos and code links
- **Quiz:** the interactive feature (see below)
- **Résumé:** `resume.html`, with a Download as PDF button
- **Connect:** email, LinkedIn and GitHub

## Interactive feature: "How well do you know me?" quiz

The code is in **`quiz.js`**. The quiz has five questions about me. The visitor picks an answer for each question, then selects **Check my score**.

- `showQuestions()` uses a `for` loop (with a second loop inside it) to build the questions and their choices from the `questions` array.
- `checkAnswers()` runs when the button is clicked. It loops through the questions and uses `if`/`else` to check that every question is answered, mark each answer right or wrong, and count the score.
- `scoreMessage(score)` uses `if`/`else if`/`else` to choose a message for the score.
- `resetQuiz()` starts the quiz again.

## Files

| File | What it does |
| --- | --- |
| `index.html` | The main page |
| `resume.html` | My résumé |
| `style.css` | The design for both pages |
| `quiz.js` | The quiz (interactive feature) |
