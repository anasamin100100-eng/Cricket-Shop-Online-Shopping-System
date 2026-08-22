# 🌐 **Live Demo:** https://cricket-shop-online-shopping-system.vercel.app/

# 🏏 Cricket Shop — Online Shopping System

A web-based Cricket Shop application demonstrating **five software design patterns** through a simple online shopping workflow.

## 📌 Project Overview

Cricket Shop is an online shopping system where users can browse cricket equipment, add products to their cart, choose gift wrapping, select a payment method, enter customer information, and receive an order receipt.

The project was developed to demonstrate how common **Software Design Patterns** can be applied to a real-world e-commerce application.

## 🧩 Design Patterns Used

### 1. Singleton Pattern
Used for the `DatabaseManager` to ensure that only one database manager instance exists.

### 2. Factory Method Pattern
Used to create different cricket products such as:

- Cricket Ball
- Cricket Bat
- Leg Guards
- Colourful Kit
- White Kit
- Cricket Shoes
- Cricket Helmet

### 3. Strategy Pattern
Used to allow the payment method to be changed at runtime.

Available payment strategies:

- Cash on Delivery
- Credit / Debit Card
- Online Banking

### 4. Observer Pattern
Used for customer order notifications when an order is placed.

### 5. Decorator Pattern
Used to dynamically add additional features to a product, such as:

- Gift Wrapping (+Rs. 200)

## ✨ Features

- 🏏 Cricket equipment catalog
- 🛒 Shopping cart
- 🎁 Gift wrapping
- 💳 Multiple payment strategies
- 👤 Customer name validation
- 🔔 Order notifications
- 🧾 Order receipt
- 💰 Automatic total calculation
- 🔙 Back navigation
- 📱 Responsive web interface

## 🛠️ Technologies

- HTML5
- CSS3
- JavaScript
- Vercel

## 📂 Project Structure

```text
CricketShop/
│
├── index.html
├── style.css
├── app.js
├── patterns.js
├── package.json
├── vercel.json
├── README.md
└── .gitignore
🚀 Running Locally

Clone the repository:

git clone https://github.com/anasamin100100-eng/Cricket-Shop-Online-Shopping-System.git

Open the project folder:

cd Cricket-Shop-Online-Shopping-System

Then open index.html in your browser.

🌐 Deployment

The application is deployed using Vercel.

Live Application:

https://cricket-shop-online-shopping-system.vercel.app/

🎓 Academic Purpose

This project was developed to demonstrate the practical implementation of software design patterns in an online shopping system.

👨‍💻 Author

Anas Amin

GitHub: https://github.com/anasamin100100-eng
