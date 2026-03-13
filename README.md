# User Management CRUD App

A simple **User Management System** built using **Node.js, Express.js, MySQL, and EJS**.
This application allows users to perform basic **CRUD operations (Create, Read, Update, Delete)** on user data.

---

## 🚀 Features

* View all users
* Add a new user
* Edit username
* Delete user with password verification
* Display total number of users on the homepage
* Simple and clean UI with CSS

---

## 🛠️ Technologies Used

* **Node.js**
* **Express.js**
* **MySQL**
* **EJS (Embedded JavaScript Templates)**
* **CSS**

---

## 📂 Project Structure

```
project-folder
│
├── index.js
├── package.json
├── .env
├── .gitignore
│
├── public
│   └── style.css
│
└── views
    ├── home.ejs
    ├── user.ejs
    ├── new.ejs
    ├── edit.ejs
    └── delete.ejs
```

---

## ⚙️ Installation

1. Clone the repository

```
git clone https://github.com/your-username/your-repository-name.git
```

2. Navigate to the project folder

```
cd your-repository-name
```

3. Install dependencies

```
npm install
```

4. Create a `.env` file in the root folder

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=app
```

5. Run the server

```
node index.js
```

---

## 🌐 Server

The application runs on:

```
http://localhost:8080
```

---

## 📌 Future Improvements

* Search users
* Pagination
* Password hashing using bcrypt
* Better UI design
* User authentication system

---


