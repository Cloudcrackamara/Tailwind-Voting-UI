# 🗳️ Hackerton 3.0 — Head of House Election
## 📸 Project Preview

### 🗳️ Voting Interface

![Voting Interface](./screenshots/voting-interface.png)

### 📊 Live Vote Results

![Live Vote Results](./screenshots/live-results.png)

### 🏆 Election Result

![Election Result](./screenshots/winner-modal.png)

# 🎯 About The Project

**Hackerton 3.0 — Head of House Election** is an interactive election application where housemates vote for one of two Head of House candidates from a fixed 20-person voter roll.

The project was built as a practical exercise in understanding how application state, user interaction, type safety, and UI rendering work together.

Rather than relying on React, Vue, or another frontend framework to manage the interface, the application uses **TypeScript and the native DOM API** to handle user interactions and update the UI in real time.

Every vote changes the application state, recalculates the standings, and immediately reflects the result on the interface.

The goal wasn't simply to make a voting page.

The goal was to understand **what actually happens underneath a frontend framework.**

---

#  Key Features

###  Interactive Voting

Users can select a voter, choose a candidate, and cast a vote through the interface.

The application immediately updates the election state without requiring a page refresh.

###  Live Vote Tally

Vote counts are recalculated after every vote and reflected across the interface.

The scoreboard provides an immediate visual representation of the current election standings.

###  Automatic Winner Detection

The application continuously evaluates the current vote distribution and determines the leading candidate.

A results modal provides a clear summary of the current election leader.

###  Strong Type Safety

The election system uses TypeScript's type system to model:

* Candidates
* Voters
* Vote records
* Election results
* Partial state

This prevents invalid values from silently entering the application.

For example, candidates are represented using union types rather than arbitrary strings.

```ts
type TCandidate = "Augustine" | "Kosisochukwu";
```

This means TypeScript can catch invalid candidates during development instead of waiting for a runtime failure.

###  Native DOM Manipulation

Instead of depending on a frontend framework, the application directly interacts with the DOM.

This provides a practical understanding of concepts that frameworks abstract away, including:

* Selecting DOM elements
* Listening for events
* Updating application state
* Re-rendering UI elements
* Managing modal interactions
* Synchronizing state with the interface

###  Accessible Results Modal

The results interface uses the native HTML `<dialog>` element rather than recreating modal behavior from scratch.

This keeps the implementation semantic while providing a clean user experience.

###  Responsive UI

The interface was designed to work across different screen sizes using responsive Tailwind CSS utilities.

The layout adapts to desktop and smaller-screen environments while keeping the voting workflow clear and accessible.

---

#  The Engineering Behind The UI

One of the most important lessons from this project was that an interactive application is fundamentally a **state-management problem**.

The flow can be simplified to:

```text
User selects voter
        ↓
User selects candidate
        ↓
Vote is validated
        ↓
Election state changes
        ↓
Vote totals are recalculated
        ↓
UI is re-rendered
        ↓
Leader is displayed
```

The interface is therefore not just a collection of buttons.

It is a visual representation of application state.

This project helped reinforce an important engineering principle:

> **The UI should be a reflection of the application's current state.**

---

#  Tech Stack

| Technology            | Purpose                                                 |
| --------------------- | ------------------------------------------------------- |
| **TypeScript**        | Strong typing, election logic, and application behavior |
| **HTML5**             | Semantic application structure                          |
| **Tailwind CSS v4**   | Responsive UI styling                                   |
| **Tailwind CLI**      | Production-style CSS compilation                        |
| **JavaScript ES2020** | Browser-executable compiled TypeScript                  |
| **Native DOM API**    | UI interaction and state-driven rendering               |
| **HTML `<dialog>`**   | Accessible results modal                                |
| **npm**               | Dependency management                                   |

### Why no React?

The project intentionally demonstrates how much can be accomplished with **TypeScript + the DOM API** without introducing a frontend framework.

Frameworks such as React provide powerful abstractions around state and rendering.

Building this project without one helped me understand those underlying concepts more deeply.

---

#  Project Structure

```text
voting-ui/
│
├── src/
│   ├── input.css
│   └── output.css
│
├── screenshots/
│   └── preview.png
│
├── index.html
├── script.ts
├── script.js
├── package.json
├── package-lock.json
└── README.md
```

### Key Files

**`index.html`**

Contains the semantic structure and UI components of the voting application.

**`script.ts`**

The main application source containing:

* Type definitions
* Election state
* Voting logic
* DOM manipulation
* Event listeners
* Winner calculation
* UI updates

**`script.js`**

The browser-compatible JavaScript generated from the TypeScript source.

**`src/input.css`**

The Tailwind CSS entry point.

**`src/output.css`**

The generated Tailwind stylesheet consumed by the application.

---

#  Getting Started

## Prerequisites

Make sure you have the following installed:

* [Node.js](https://nodejs.org/)
* npm
* TypeScript
* VS Code or another code editor
* A local development server such as Live Server

---

## 1. Clone the Repository

```bash
git clone https://github.com/Cloudcrackamara/<repo-name>.git

cd <repo-name>
```

Replace `<repo-name>` with the actual repository name.

---

## 2. Install Dependencies

```bash
npm install
```

This installs the project's Tailwind CSS v4 tooling and required dependencies.

---

## 3. Start Tailwind

Run the Tailwind CLI in watch mode:

```bash
npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch
```

Tailwind will watch the project for changes and regenerate the compiled CSS automatically.

---

## 4. Compile TypeScript

Compile the TypeScript source to ES2020 JavaScript:

```bash
tsc script.ts --target ES2020
```

This generates the browser-ready `script.js`.

---

## 5. Run The Application

Open `index.html` using a local development server such as **VS Code Live Server**.

Then:

1. Select a voter.
2. Select a Head of House candidate.
3. Cast the vote.
4. Watch the vote count update.
5. Open the results modal.
6. Check the current leader.

---

#  What I Learned Building This

This project went beyond creating a visually appealing interface.

It became an exercise in understanding **how frontend applications actually work underneath the abstractions.**

### 1. TypeScript Is More Than Syntax

I used TypeScript to model the actual domain of the application.

Instead of treating candidates and voters as arbitrary strings, I defined explicit types.

```ts
type TCandidate = "Augustine" | "Kosisochukwu";
```

This allows the compiler to help enforce the rules of the election.

---

### 2. Application State Drives The UI

A vote changes the underlying state.

The UI should then represent that new state.

This forced me to think about:

```text
State
  ↓
Calculation
  ↓
Rendering
```

rather than simply manipulating individual elements whenever something happens.

---

### 3. `Record` Is Powerful For Structured State

The election results can be modeled using a strongly typed record:

```ts
Record<TCandidate, number>
```

This creates a predictable relationship between each candidate and their vote count.

It also prevents accidentally introducing unsupported candidate keys.

---

### 4. `Partial` Is Useful For Flexible State

`Partial` becomes useful when representing incomplete or progressively constructed data.

Rather than forcing every property to exist immediately, TypeScript can express that some properties may not have been populated yet.

---

### 5. DOM Manipulation Makes Framework Abstractions Visible

Working directly with the DOM exposed concepts that frameworks normally hide:

```text
Event
 ↓
State change
 ↓
DOM update
```

That experience made me think more critically about what frameworks are actually doing for developers.

---

#  Debugging Lessons

One of the most valuable parts of this project was debugging state-management issues.

I encountered problems involving things such as:

* Stale object references
* UI rendering timing
* Keeping displayed vote counts synchronized with application state
* Ensuring interactions updated the correct elements
* Separating source TypeScript from generated JavaScript

These issues reinforced a major lesson:

> **When the UI is wrong, don't immediately fix the UI. First ask whether the underlying state is correct.**

That mindset is applicable far beyond a voting application.

---

# 🎨 Styling & Build Pipeline

The project uses **Tailwind CSS v4** through the CLI rather than relying on the CDN version.

The workflow is:

```text
input.css
    ↓
Tailwind CLI
    ↓
output.css
    ↓
index.html
```

This approach provides a more realistic development workflow and demonstrates familiarity with CSS build tooling.

---

#  Responsive Design

The interface was built with responsive behavior in mind.

Tailwind's responsive utilities were used to ensure that:

* Voting controls remain usable on smaller screens
* Content scales appropriately
* Candidate cards remain readable
* Results remain visually clear
* The overall layout adapts across viewport sizes

The goal was not simply to make the page "fit" on mobile.

It was to maintain a usable voting experience regardless of screen size.

---

#  Future Improvements

Possible improvements for future versions include:

* [ ] Persist votes using LocalStorage
* [ ] Add an election reset mechanism
* [ ] Add vote history
* [ ] Prevent duplicate voting
* [ ] Add animated scoreboard transitions
* [ ] Add election statistics
* [ ] Introduce automated tests for the election engine
* [ ] Connect the application to a backend API
* [ ] Persist election results in a database
* [ ] Add authentication and role-based access
* [ ] Deploy the application with CI/CD

A future backend implementation could transform this from a client-side simulation into a small distributed election system.

---

#  What This Project Demonstrates

This project demonstrates my ability to:

* Build interactive interfaces from scratch
* Work confidently with TypeScript
* Model application domains with strong types
* Manage UI state
* Manipulate the DOM directly
* Build responsive interfaces with Tailwind CSS
* Work with modern CSS tooling
* Debug state-related frontend problems
* Think about accessibility
* Separate source code from generated build artifacts
* Understand the abstractions provided by frontend frameworks

More importantly, it demonstrates an engineering mindset focused on **understanding the system rather than simply making the interface work.**

---

# 👨🏽‍💻 About The Developer

## Amarachi Ekwebelem

**Cloud & DevOps Engineer | Full-Stack Developer**

I enjoy building software with a strong focus on **systems thinking, automation, cloud infrastructure, and reliable engineering practices.**

My background in Cloud & DevOps influences how I approach application development — I don't only think about whether code works.

I think about:

> **How does it scale?
> How does it fail?
> How is it deployed?
> How is it maintained?
> And how can the system be made more reliable?**

### Connect With Me

* 💼 **LinkedIn:** [ekwebelemamarachi](https://linkedin.com/in/ekwebelemamarachi)
* 🐙 **GitHub:** [@Cloudcrackamara](https://github.com/Cloudcrackamara)
* 🌐 **Portfolio:** [cloudcrackamara.github.io](https://cloudcrackamara.github.io/)

---

<div align="center">

### Built with TypeScript, Tailwind CSS, curiosity, with an engineering mindset. 

**Hackerton 3.0 — Head of House Election**

</div>
