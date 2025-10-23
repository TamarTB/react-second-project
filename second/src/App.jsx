import React from 'react'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Book from './Book'

const books = [{
  title: "דם קר",
  author: "יונה ספיר",
  likes: 4000,
  onshelf: true
},
{
  title: " מגן אנושי",
  author: "יונה ספיר",
  likes: 59,
  onshelf: false
},
{
  title: "התנקשות ",
  author: "יונה ספיר",
  likes: 3098,
  onshelf: true
}];
function App() {

  return (
    <>
      <h1>ספריה</h1>
      <Book book={books[0]} index="1" />
      <Book book={books[1]} index="2" />
      <Book book={books[2]} index="3" />
    </>
  )
}
export default App;