# 📋 Technical Requirements Document

## 🎯 Project Overview
This document translates the user stories from the Quiz App assignment into detailed technical specifications and implementation requirements.

---

## 🏗️ Architecture Design

### **Class Structure & OOP Implementation**

#### **1. Base Question Class**
- **Properties**:
  - `_id` (private): Unique question identifier
  - `_text` (private): Question text content
  - `_options` (private): Array of answer options
  - `_correctAnswer` (private): Correct answer(s)
- **Methods**:
  - `isCorrect(userAnswer)`: Abstract method for answer validation
  - `render()`: Abstract method for DOM rendering
  - `clearSelection()`: Removes all selections
  - `setSelectedAnswer(answer)`: Sets specific selection (for loading state)

#### **2. SingleChoiceQuestion Class (extends Question)**
- **Inheritance**: Extends Question base class
- **Polymorphism**: Overrides `isCorrect()`, `clearSelection()`, `setSelectedAnswer()` and `render()` methods

#### **3. MultipleChoiceQuestion Class (extends Question)**
- **Inheritance**: Extends Question base class
- **Polymorphism**: Overrides `isCorrect()`, `clearSelection()`, `setSelectedAnswer()` and `render()` methods

#### **4. Storage Class**
- **Methods**:
  - `save(data)`: Serialize and store data
  - `load()`: Retrieve and deserialize data
  - `clear()`: Remove stored data
  - `exists()`: Check if data exists

#### **5. Quiz Class**
- **Composition**: Contains array of Question objects and Storage instance
- **Methods**:
  - `addQuestion(question)`: Add question to quiz
  - `setAnswer(questionId, answer)`: Store user answer
  - `resetAnswers()`: Clear all answers
  - `_calculateScore()`: Compute final results
  - `submit()`: Complete quiz and save results
  - `loadProgress()`: Restore previous session

---

## 🔧 Technical Implementation Details

### **DOM Manipulation Requirements**

#### **Question Rendering**
- **TR-002**: Radio buttons for single-choice questions with unique `name` attributes
- **TR-003**: Checkboxes for multiple-choice questions with shared `name` attributes

#### **UI State Management**
- **TR-007**: Button state changes based on completion status
- **TR-008**: Results screen overlay with score and pass/fail status

### **LocalStorage Persistence Requirements**

#### **Data Structure**
```javascript
{
  [questionId]: answer, // string for single, array for multiple
  ...
}
```

#### **Persistence Rules**
- **TR-010**: Save answers immediately when user makes selection
- **TR-011**: Restore answers on page refresh if quiz not completed
- **TR-012**: Clear storage after quiz completion

### **Event Handling Requirements**

#### **Custom Events**
- **TR-015**: `answerSelected` event with question details
- **TR-016**: Event delegation for dynamic content

---

### **File Structure**
```
QuizApp/
├── index.html                 # Main HTML structure
├── styles.css                 # CSS styling and responsive design
├── js/
│   ├── models/
│   │   ├── Question.js        # Base Question class
│   │   ├── SingleChoiceQuestion.js  # Single choice implementation
│   │   └── MultipleChoiceQuestion.js # Multiple choice implementation
│   ├── Storage.js             # LocalStorage management
│   ├── Quiz.js                # Quiz logic and state management
│   └── main.js                # Main application and event handling
├── README.md                  # Project documentation
└── TECHNICAL_REQUIREMENTS.md  # This document
```
