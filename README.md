# Data Structure Visualizer

An interactive web-based **Data Structure Visualizer** built using **HTML, CSS, and JavaScript**. The project provides a visual and interactive way to understand how common data structures work by allowing users to perform operations and see the changes represented dynamically on the screen.

The goal of this project is to make learning data structures more intuitive by connecting the underlying logic with visual representations.

---

## Features

### Array

The Array visualizer currently supports:

* Push an element
* Pop an element
* Insert an element at a specific index
* Update an element
* Delete an element from a specific index
* Search for an element
* Highlight the searched element
* Clear search highlighting

Each element displays its corresponding **index and value**.

---

### Stack

The Stack visualizer demonstrates the **LIFO (Last In, First Out)** principle.

Supported operations:

* Push an element
* Pop an element
* Visual representation of the stack
* Identification of the TOP element

Elements are displayed vertically to represent how items are added and removed from the stack.

---

### Queue

The Queue visualizer demonstrates the **FIFO (First In, First Out)** principle.

Supported operations:

* Enqueue an element
* Dequeue an element
* Visual representation of the queue
* Identification of the Front element
* Identification of the Rear element

Elements are displayed horizontally to represent the flow of elements through the queue.

---
## User Interface

The current interface is inspired by modern glass UI and glassmorphism design principles, using elements such as translucent containers, subtle visual effects, and a dark gradient aesthetic.

The UI is still a work in progress and will continue to evolve toward a cleaner, more minimalist, and user-focused design, with future improvements to the layout, visual hierarchy, animations, and overall user experience.


## Technologies Used

* **HTML5** — Page structure and UI elements
* **CSS3** — Styling, layout, animations and responsive visual design
* **JavaScript** — Data structure logic, DOM manipulation, event handling, and dynamic rendering

No external frameworks or libraries are currently used.

---

## Project Structure

```text
Data-Structure-Visualizer/
│
├── ds_rep.html
│
├── style.css
│
├── main.js
│
├── array.js
│
├── stack.js
│
└── queue.js
```

### File Responsibilities

**`ds_rep.html`**

Contains the main structure of the application, navigation menu, input fields, buttons, and visualization containers.

**`style.css`**

Handles the visual appearance of the application.

**`main.js`**

Controls navigation between the different data structure sections.

**`array.js`**

Contains the logic and rendering functionality for the Array visualizer.

**`stack.js`**

Contains the logic and rendering functionality for the Stack visualizer.

**`queue.js`**

Contains the logic and rendering functionality for the Queue visualizer.

---

## How to Run

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Open the project folder.

3. Open `ds_rep.html` in your web browser.

No installation or additional dependencies are required.

---

## Data Structures Covered

| Data Structure | Status        |
| -------------- | ------------- |
| Array          | ✅ Implemented |
| Stack          | ✅ Implemented |
| Queue          | ✅ Implemented |
| Linked List    | 🔄 Planned    |
| Tree           | 🔄 Planned    |
| Graph          | 🔄 Planned    |
---

## Project Goals

This project was created as a hands-on way to strengthen understanding of:

* Data structure operations
* JavaScript arrays and built-in methods
* DOM manipulation
* Event listeners
* Dynamic rendering
* Separation of logic and presentation
* CSS layouts and animations
* Interactive user interfaces

The project will continue to evolve with additional data structures, operations, and visualizations.

---

## Future Improvements

Planned improvements include:

* Add Linked List visualization
* Add Tree visualization
* Add Graph visualization
* Add Heap visualization
* Add Hash Table visualization
* Add sorting algorithm visualizations
* Add step-by-step operation animations
* Add operation history
* Improve UI design
* Add algorithm complexity information
* Add educational explanations for each operation

---

Built as a personal learning project to explore **Data Structures, JavaScript, DOM manipulation, and frontend development**.


