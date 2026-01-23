# Interactive Rating Component

A clean and accessible interactive rating component built with **HTML, CSS, and vanilla JavaScript**. Users can select a rating, submit their choice, and receive immediate visual feedback via a thank-you state.

This project is a solution to the **Interactive Rating Component** challenge on [Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI).

---

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Features](#features)
- [Author](#author)

---

## Overview

### The challenge

Users should be able to:

- Select and submit a number rating
- See the **“Thank you”** card state after submitting a rating
- See hover and focus states for all interactive elements on the page

---

### Screenshot

### Mobile Screenshot

![](/assets/screenshots/mobile-screenshot.png)

### Desktop Screenshot

![](/assets/screenshots/desktop-screenshot.png)

---

### Links

Live Site URL: [Profile Card Component](https://your-live-site-url.com)

---

## My process

### Built with

- Semantic HTML5
- CSS custom properties
- Flexbox
- Mobile-first workflow
- Vanilla JavaScript (DOM manipulation & events)

---

### Features

#### Interactive rating selection

```js
document.querySelectorAll(".js-rating").forEach((rating) => {
  rating.addEventListener("click", () => {
    if (document.querySelector(".clicked")) {
      document.querySelector(".clicked").classList.remove("clicked");
    }
    rating.classList.add("clicked");
    selected = rating.innerText.trim();
  });
});
```

---

#### State switching without page reload

```js
container.classList.add("submitted");
```

```css
.container.submitted .rate {
  display: none;
}

.container.submitted .thank {
  display: initial;
}
```

---

#### Dynamic feedback message

```js
selectedRating.innerText = `You selected ${selected} out of 5`;
```

---

#### Submission guard

```js
submitBtn.addEventListener("click", () => {
  if (!selected) return;

  container.classList.add("submitted");
  selectedRating.innerText = `You selected ${selected} out of 5`;
});
```

---

## Author

Github - [Lewis](https://github.com/Lewis-mbui)
