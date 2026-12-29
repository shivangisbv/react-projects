import React, { useState } from "react";
import WordOmitter from "../OmittWords/WordOmitter";

function Article({articles}) {
  console.log("const", articles);
const [sortedArticles,setSorttedArticles] = useState(articles);

const sortbyVote = () =>{
 const sortVote = [...sortedArticles].sort((a,b) => b.upvotes - a.upvotes);
 setSorttedArticles(sortVote);
}
const sortbyDate = () =>{
  const sortDate = [...sortedArticles].sort((a,b) => new Date(b.date) - new Date(a.date));
  setSorttedArticles(sortDate)
}
  return (
    <>
      <div className="card flex flex-col shadow-black p-4 m-4">
            <h1>Article</h1>
            <div>
              <h1>Sort by</h1>
              <button type="button" className="px-4 py-2 bg-blue-500 text-black rounded hover:bg-blue-600" onClick={sortbyVote}>Most Upvotes</button>
              <button type="button"  className="px-4 py-2 bg-green-500 text-black rounded hover:bg-green-600" onClick={sortbyDate}>Most Recent</button>
            </div>
            <table className="table-auto shadow-lg-md p-4 m-4">
              <thead className="bg-grey-200 flex-col text-black">

                <tr className="flex space-x-4 justify-between">
                  <th>Title</th>
                  <th>Upvotes</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody className="bg-grey-200 flex-col text-black">
                {
                 sortedArticles && sortedArticles.map((article, index) =>(
                    <tr key ={index} className="flex space-x-4 justify-between">
                      <td>{article.title}</td>
                      <td >{article.upvotes}</td>
                      <td >{article.date}</td>
                    </tr>
                    ) )
                  }

              </tbody>
            </table>
       </div>
       <WordOmitter />
    </>

  )
}

export default Article;