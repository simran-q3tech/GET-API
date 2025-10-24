import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [post, setPost]=useState([]);
  const [loading, setLoading]= useState(true);
  const [error, setError]= useState(null);

  useEffect(
    ()=> {
      const fetchPost= async ()=>{
        try{
          const response = await fetch("https://jsonplaceholder.typicode.com/posts");
          if(!response.ok){
            throw new Error ("Not able to fetch data!");
          }
          const data= await response.json();
          setPost(data);
        }
        catch(err){
          setError(err.message);
        }
        finally{
          setLoading(false);
        }
      }
      fetchPost();
    },[]
  );

  if(loading) return <h2>Loading Posts...</h2>
  if(error) return <h2>Error: {error}</h2>




  return (
    <>

      <div>
        <h2>JSON PLACEHOLDER POSTS</h2>
        <div>
        {post.map((post) => (
          <div>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
        </div>
      </div>

    </>
  )
}

export default App;
