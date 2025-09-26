import React, { useState } from 'react'

const App = () => {

const [textInput, setTextInput] = useState("");
const title1 = "Understanding difference between grid-auto and grid-template";

const data = [
  {
    title:  "Understanding difference between grid-auto and grid-template", 
    date: "Oct 09, 2018",
    paragraph: "With all the new properties related to CSS GRID"
  },
  {
    title:  "Understanding difference between grid-auto and grid-template", 
    date: "Oct 09, 2018",
    paragraph: "With all the new properties related to CSS GRID"
  }
];

// function to highlight words
const highlight = (text, query) => {

  // nothing to highlight if empty
  if (!query) return text; 

  //used regex to split text into parts
  const regex = new RegExp(`(${query})`, "gi"); 
  const parts = text.split(regex);

  // map over words 
  return parts.map((part, index) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <mark key={index} style={{ backgroundColor: "yellow" }}>
        {part}
      </mark>
    ) : (
      part
    )
  );
}


  return (
    <div style={{backgroundColor: 'lightgray'}}>
      <h1>Search</h1>
      <div>
        <input type='text' placeholder='search'  value ={textInput} onChange={(e=> setTextInput(e.target.value))} />
      </div>

      <div>
        {
          data.map((post) =>{
            return (
              <div>
                <h2>{post.title}</h2>
                <p>{post.date}</p>
                <p>{highlight(post.paragraph, textInput)}</p>
              </div>
            )
          }
        )
        }
      </div>
    </div>
  )
}

export default App