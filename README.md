# 💻 Typer-Face: User Stories

A breakdown of the core features, user expectations, and development tasks for the **Typer-Face** typing speed test app.



## ✅ MUST-HAVE FEATURES



### 📱 Responsive and Accessible Design

**🧑 User Story**  
As a general user, I want the website to be responsive on various devices so that I can take the typing test on my preferred device.

**✅ Acceptance Criteria**

- [ ] Layout adapts to different screen sizes (desktop, tablet, smartphone).
- [ ] Design follows accessibility standards (contrast, keyboard navigation, readable fonts).

**🛠️ Tasks**

- [ ] Implement responsive CSS and layout.
- [ ] Test responsiveness on multiple devices.
- [ ] Ensure accessibility (ARIA labels, focus states, etc.).



### ▶️ Start and Stop Actions

**🧑 User Story**  

As a casual user, I want to start and stop the typing test so I can measure my speed accurately.

**✅ Acceptance Criteria**

- [ ] Test begins on clicking a **Start** button.
- [ ] Test ends on clicking a **Stop** button.
- [ ] Clear UI cues indicate start/stop actions.

**🛠️ Tasks**

- [ ] Create `Start` and `Stop` buttons.
- [ ] Trigger timer and text input logic.
- [ ] Display test status (e.g., "Test running...").



### 📝 Display Typing Sample Text

**🧑 User Story**  
As a user, I want to see a sample of text to type so I can follow along and measure my typing speed.

**✅ Acceptance Criteria**
- [ ] A visible sample paragraph appears before test begins.
- [ ] Text is randomly selected based on difficulty level: `Easy`, `Medium`, or `Hard`.

**🛠️ Tasks**
- [ ] Build a text bank categorized by difficulty.
- [ ] Display one random sample per test.
- [ ] Apply clear, readable formatting.



### ⌨️ Typing Input Section

**🧑 User Story**  
As a user, I want a dedicated space to type so that I can input my text accurately.

**✅ Acceptance Criteria**
- [ ] A clean text area is available for typing.
- [ ] Input area starts empty with a helpful placeholder.
- [ ] Input is separate from the displayed sample.

**🛠️ Tasks**
- [ ] Add styled `textarea` for typing.
- [ ] Use placeholder text like `"Start typing here..."`.
- [ ] Clear input on test reset.



### ⏱️ Calculate & Display WPM

**🧑 User Story**  
As a user, I want to see my typing speed in **Words Per Minute (WPM)** after finishing the test so I can evaluate my performance.

**✅ Acceptance Criteria**
- [ ] WPM is calculated based on correct words and elapsed time.
- [ ] Results include difficulty level and total time.
- [ ] Results shown immediately after test.

**🛠️ Tasks**
- [ ] Implement WPM calculation logic.
- [ ] Create results display area.
- [ ] Show feedback after test ends.



## 🟡 SHOULD-HAVE FEATURES



### 🔁 Retry Button

**🧑 User Story**  
As a user, I want to retry the test quickly so I can practice and improve my speed.

**✅ Acceptance Criteria**
- [ ] A visible **Retry** button appears after test ends.
- [ ] New test uses same difficulty level.

**🛠️ Tasks**
- [ ] Add Retry button with reset logic.
- [ ] Keep difficulty setting persistent across attempts.



### 🎯 Real-Time Accuracy Feedback

**🧑 User Story**  
As a user, I want live feedback on my typing accuracy so I can instantly see mistakes.

**✅ Acceptance Criteria**
- [ ] Correctly typed text highlights in **blue**.
- [ ] Mistyped text highlights in **red**.

**🛠️ Tasks**
- [ ] Compare user input to target text live.
- [ ] Color-code correct/incorrect text.
- [ ] Update feedback as user types.



### Instructions Modal

**🧑 User Story**  
As a new user, I want clear instructions so I understand how to use the test before starting.

**✅ Acceptance Criteria**
- [ ] Instructions are available via a button (e.g., "How to Use").
- [ ] Modal includes steps to start and finish the test.

**🛠️ Tasks**
- [ ] Create modal with usage guide.
- [ ] Add button to open modal before test starts.



## 🟣 COULD-HAVE FEATURES



### 🏆 Best Results Display

**🧑 User Story**  
As a competitive user, I want to see my best scores per difficulty level to track my improvement.

**✅ Acceptance Criteria**
- [ ] Best WPM for each difficulty is stored locally.
- [ ] Results are visible on the main screen or results page.

**🛠️ Tasks**
- [ ] Use `localStorage` to save high scores.
- [ ] Add UI section showing best WPMs.



### 🎉 End of User Stories

Track these features through GitHub Issues or a Project Board for full visibility and collaboration!

