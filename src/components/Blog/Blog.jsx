import './Blog.css'
function Blog(){
  let book={
    title:"Introduction to Web development",
    Author:"Ravikumar",
    date:"25 November 2026",
    categeory:"Technology",
    description:"Learn the basics of HTML, CSS and Java Script to start you journey as a web developer"
  }  
  return(
    <div className="card">
        <h2>Blog Title:{book.title}</h2><br />
        <h2>Author Name:{book.Author}</h2><br />
        <h2>Published Date:{book.date}</h2><br />
        <h2>Category:{book.date}</h2><br />
        <strong>Blog Description:{book.description}</strong> <br />
        <button>Read more</button>
    </div>
  )
}
export default Blog;