Below is a **clean, professional README** you can paste into your repo.
It is detailed but still **simple and student-friendly**, which is good for internship reviewers.

You can create a file called:

```id="jybplm"
README.md
```

in the **root folder** of your project and paste this.

---

# README.md

```markdown
# 📸 Celebrare Photo Gallery

This project is a **React Photo Gallery Web Application** built as part of the **Celebrare Frontend Internship Pre-Screening Assignment**.

The application fetches photos from a public API, displays them in a responsive grid, allows users to search by photographer name, and mark photos as favourites.

---

# 🚀 Live Features

- Fetch photos from the **Picsum Photos API**
- Display images in a **responsive grid layout**
- Search photos by **photographer name**
- Mark photos as **favourites**
- Persist favourites using **localStorage**
- Smooth UI built with **Tailwind CSS**
- Optimized rendering using **React hooks**

---

# 🛠 Tech Stack

- **React**
- **Vite**
- **Tailwind CSS**
- **JavaScript (ES6+)**
- **React Hooks**
- **localStorage API**

---

# 📂 Project Structure

```

src/
│
├── components
│   ├── SearchBar.jsx
│   ├── Gallery.jsx
│   └── PhotoCard.jsx
│
├── hooks
│   └── useFetchPhotos.js
│
├── reducer
│   └── favouritesReducer.js
│
├── App.jsx
├── main.jsx
└── index.css

```

---

# ⚙️ Key Concepts Implemented

## 1️⃣ Custom Hook

`useFetchPhotos` handles all API fetching logic and returns:

- photos
- loading
- error

This keeps the UI components clean and separates **data logic from presentation logic**.

---

## 2️⃣ useReducer for State Management

Favourites are managed using **useReducer** instead of useState.

Reducer actions:

```

ADD_FAVOURITE
REMOVE_FAVOURITE

```

This keeps the logic centralized and easier to manage.

---

## 3️⃣ useMemo Optimization

Filtering photos based on search input uses **useMemo**.

This ensures filtering only runs when:

- photos change
- searchTerm changes

This avoids unnecessary computations.

---

## 4️⃣ useCallback Optimization

Handlers like search and toggle favourite use **useCallback**.

This prevents unnecessary function re-creation and reduces unnecessary child component re-renders.

---

## 5️⃣ localStorage Persistence

Favourite photos are saved using **localStorage**.

This allows favourites to persist even after refreshing the page.

---

# 🔎 How Search Works

1. User types in the search input.
2. `handleSearch` updates `searchTerm` state.
3. Component re-renders.
4. `useMemo` filters photos based on photographer name.
5. Filtered results are passed to the Gallery component.

---

# 🖼 API Used

Picsum Photos API

```

[https://picsum.photos/v2/list?limit=30](https://picsum.photos/v2/list?limit=30)

```

This API returns photo metadata including:

- photo id
- author name
- image URL

---

# ▶️ Running the Project Locally

Clone the repository:

```

git clone [https://github.com/sajjanshiva/celebrare-photo-gallery.git](https://github.com/sajjanshiva/celebrare-photo-gallery.git)

```

Navigate to the project folder:

```

cd celebrare-photo-gallery

```

Install dependencies:

```

npm install

```

Start development server:

```

npm run dev

```

---

# 🎥 Assignment Submission

This repository contains the code for the **Celebrare Frontend Internship assignment**.

Submission includes:

- GitHub repository
- Screen recording explaining the implementation

---

# ✨ Author

**Shiva Mani**

GitHub:  
https://github.com/sajjanshiva

```

---

# 👍 After adding this

Run:

```bash
git add README.md
git commit -m "Added project README"
git push
```

Your repo will look **much more professional**.

---

If you want, I can also show you **one small improvement in your project that could impress the Celebrare reviewer when they read your code.**
