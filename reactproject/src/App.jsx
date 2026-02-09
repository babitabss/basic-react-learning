// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css';
import {Greeting, ProductCard, ProfileCard }  from './Greeting';

function App() {
  return (
    <div>
      <Greeting name = "Babita"/>
      <Greeting name = "john"/>
      <Greeting name = "anuja"/>
      
      <h2>Product List</h2>
      <ProductList />
      <Profile/>
    </div>
  );
  
}

function ProductList(){
  const products = [
    { id: 1, title:"Laptop", price: 800, image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bGFwdG9wfGVufDB8fDB8fHww"},
    { id: 2, title: "phone", price: 500, image: "https://imgs.search.brave.com/dPLfhW7uiLTeMMk4CD6DIsh-EYjCelwZL_-TcW7sgs4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1waG90by9z/bWFydHBob25lLWNo/aWxkLWhhbmRzLXdp/dGgtaW5jb21pbmct/bW90aGVyLWNhbGwt/c2NyZWVuXzE2OTAx/Ni00MzExMS5qcGc_/c2VtdD1haXNfaHli/cmlkJnc9NzQwJnE9/ODA" },
    { id: 3, title: "Headphones", price: 100, image: "https://imgs.search.brave.com/u0gsQj1g0gMwXzLU9O9TMAErpvzd8xvSETBUurnO8cg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1waG90by9o/ZWFkcGhvbmVzLWF1/ZGlvLWxpc3Rlbl8x/MjAzLTc1NzkuanBn/P3NlbXQ9YWlzX2h5/YnJpZCZ3PTc0MCZx/PTgw"},
    { id: 4, title: "Camera", price: 300, image: "https://imgs.search.brave.com/1B8mc2Z_D5lEeTAmvcUEH2fq0uFByt0wTvkKItzDS6Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNjE4/MDY2MjIyL3Bob3Rv/L2NhbWVyYS1jYXB0/dXJpbmctYS1mb3Jl/c3QuanBnP3M9NjEy/eDYxMiZ3PTAmaz0y/MCZjPU1xcjNmRkky/UVBZMDlfYnUzR3lS/WUp2Y2R3Qk8ycWVI/UFQ4OEdGc0xUUzQ9"},
    { id: 5, title: "Watch", price: 150, image: "https://imgs.search.brave.com/Y3UJjPPPIjkPp9Ysw-S_-JS9Qq_rlcqTKL8MhGCJkBc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/cGl4YWJheS5jb20v/cGhvdG8vMjAyMy8w/My8xMy8wNy81Mi93/YXRjaC03ODQ5MjEy/XzY0MC5qcGc"},
  ];

  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard
          key={product.id}
          title={product.title}
          price={product.price}
          image={product.image}
        />  
      ))}
    </div>
  )
}

function Profile(){
  return (
    <div className= "profileli">
      <ProfileCard
        name = "Babita"
        email = "itsssbabita221@gmail.com"
        avatar= "https://imgs.search.brave.com/ZCjO8jbjQ6up3sCiwgD2gFXoaZ0td9wdekLaCMntdkc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA1LzM4LzAxLzc2/LzM2MF9GXzUzODAx/NzYxMl8waUJ4NXc3/UlhrZEVXeWJIQjhu/TGZqYWNJeEM4eWpK/Vi5qcGc"
        />
    </div>
  );
}

export default App;


