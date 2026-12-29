import{BrowserRouter as Router, Route, Routes, NavLink } from 'react-router-dom';
import './App.css'
import FormTask from './FormTask/FormTask';
import FormData from './FormTask/FormData';
import SlidesTab from './SlidesTabs/SlidesTab';
import TodoList from './TodoList/TodoList';
import Article from './article/Article';
import ArticleConstants from './ArticleConstants';
import CounterComponent from './CounterComponent/CounterComponent';


function App() {
   console.log("App.js -> Articles data:", ArticleConstants);
  return (
    <>
      <Router >
          <nav className='nav'>
            <NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : "")}>Todo Tab</NavLink>
            <NavLink to="/slides" className={({ isActive }) => (isActive ? "active-link" : "")}>Slides Tab</NavLink>
            <NavLink to="/forms" className={({ isActive }) => (isActive ? "active-link" : "")}>Form Tab</NavLink>
            <NavLink to="/formdata" className={({ isActive }) => (isActive ? "active-link" : "")}>Form Data Tab</NavLink>
            <NavLink to="/article" className={({ isActive }) => (isActive ? "active-link" : "")}>Article Sort</NavLink>
            <NavLink to="/counter" className={({isActive}) => ( isActive ? "active-link" : "")}> Counter Tab</NavLink>
          </nav>
          <Routes>
            <Route path='/' element={<TodoList />} />
            <Route path='/slides' element={<SlidesTab /> } />
            <Route path='/forms' element={<FormTask />} />
            <Route path='/formData' element={<FormData />} />
            <Route path="/article" element={<Article articles={ArticleConstants} />} />
            <Route path="/counter" element={<CounterComponent />} />

          </Routes>
      </Router>
    </>
  )
}

export default App
