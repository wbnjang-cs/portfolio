import { useState } from "react" 

export function ImagePage() {

  const [waitingFetch, setWaitingFetch] = useState(false);
  const [imageURL, setImageURL] = useState("");
  const [error, setError] = useState("");

  const backendURL = import.meta.env.VITE_BACKEND_URL;

  async function fetchImage() {
    try {
      setWaitingFetch(true);
      const response = await fetch(`${backendURL}/image/generate`);
      if (!response.ok) {
        throw new Error(`Request Failed: ${response.status}`)
      }
      const resJson = await response.json();
      setImageURL(resJson.link);
    }
    catch (er) {
      if (er instanceof Error) {
        setError(er.message); // "Request Failed: 502"
      }
      else {
        setError("Unknown error");
      }
      
    }
    finally {
      setWaitingFetch(false);
    }
  }
  

  return (
    <main>
      <button onClick={fetchImage} disabled={waitingFetch}>Get Image</button>
      {imageURL !== "" && <img src={imageURL} alt="Random result from Pixabay"/>}
      {waitingFetch && <p>waiting for server response</p> }
      {error !== "" && <p>Error occurred: {error}</p> }
      {error !== "" && <button onClick={() => {setError("")}}>OK</button> }
    </main>
  )
}