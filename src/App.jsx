import React from 'react'
import Cards from './components/cards/cards.jsx'
import Header from './components/header/header.jsx'
import FilterProject from './components/usestate/usestate.jsx'
import Counter from './components/counter/counter.jsx'
import Notes from './components/notes/notes.jsx'

const App = () => {
  const products = [
    { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzIydvEf9-vTPba_oR4fletzd3RCB51u8fkYrArNjg5Qz2jL__XUT8Mcc&s=10", name: "Product 1", price: "$19.99" },
    { img: "https://plus.unsplash.com/premium_photo-1673697239909-e11521d1ba94?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZXZlbmluZ3xlbnwwfHwwfHx8MA%3D%3D", name: "Product 2", price: "$29.99" },
    { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh8EoDQliXYgD34AU641Iew3VMrTHUYjhcEixAGreBCPeJ3LLUT-Com70&s=10", name: "Product 3", price: "$39.99" },
    { img: "https://images.unsplash.com/photo-1503803548695-c2a7b4a5b875?w=620&auto=format&fit=crop&q=60&ixlib=rb-4.1.0", name: "Product 4", price: "$49.99" },
    { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzIydvEf9-vTPba_oR4fletzd3RCB51u8fkYrArNjg5Qz2jL__XUT8Mcc&s=14", name: "Product 5", price: "$59.99" },
    { img: "https://images.unsplash.com/photo-1503803548695-c2a7b4a5b875?w=620&auto=format&fit=crop&q=60&ixlib=rb-4.1.0", name: "Product 6", price: "$69.99" }
  ]

  const PROJECTS_DATA = [
  { id: 1, title: "E-Commerce Frontend", category: "Web Dev", desc: "A responsive store built with React." },
  { id: 2, title: "Linear Regression Tool", category: "Data Science", desc: "Python script utilizing Least Squares." },
  { id: 3, title: "Portfolio Template", category: "Web Dev", desc: "Clean HTML/CSS developer portfolio." },
  { id: 4, title: "Customer Churn Model", category: "Data Science", desc: "Classification model using pandas and scikit-learn." },
  { id: 5, title: "Weather Dashboard", category: "Web Dev", desc: "Fetches and displays live weather data via API." }
];
  return (
    <div>
      <Header />
      <Cards products={products} />
      <FilterProject PROJECTS_DATA={PROJECTS_DATA} />
      <Counter />
      <Notes />

      
    </div>
  )
}

export default App
