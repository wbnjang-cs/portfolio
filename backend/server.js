import express from "express";
import dotenv from "dotenv";
import crypto from "node:crypto";
import cors from "cors";

dotenv.config();
const app = express();
const PORT = 3000;
app.listen(PORT, (error) => {
  if (error) {
    console.error('Failed to start server:', error);
    return;
  }
  console.log(`Server running on http://localhost:${PORT}`);
});

app.use(cors());
//==========================================================================================================
const pictureAPIKey = process.env.PIXABAY_API_KEY

const pictureSearchTerm = encodeURIComponent("dog+smiling");

const pictureURL = `https://pixabay.com/api/?key=${pictureAPIKey}&q=${pictureSearchTerm}&image_type=photo`;

async function getImage() {
  try {
    const pictureResponce = await fetch(pictureURL);
    
    const pictureJson = await pictureResponce.json();
    const hitIndex = crypto.randomInt(0, pictureJson.hits.length);

    const pictureLink = pictureJson.hits[hitIndex].webformatURL;
    console.log(pictureLink);
    return pictureLink;
  }
  catch (error){
    console.log("fetch error", error)
  }
}

app.get("/image/generate", async (req, res) => {
  const link = await getImage();
  res.status(200).json({"link": link})
})