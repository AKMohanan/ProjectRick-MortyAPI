import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app=express();
const port=3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));

app.get("/",(req,res)=>{
    res.render("index.ejs",{
        charname:"The Rick and Morty show",
        imagelink:"https://ew.com/thmb/TxxE2M6LSxBiK7RHcfsWCVfV69E=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ram_723783287839232-2000-39459ae95d2146e2bc0f95b0d7323b92.jpg",
    });
})


app.post("/", async(req,res)=>{
    try{
    const pagenumber=req.body.pageno;
    const characternumber=req.body.charno;
    const response = await axios.get("https://rickandmortyapi.com/api/character?page="+pagenumber);
    
    res.render("index.ejs",{
        charname:response.data.results[characternumber-1].name,
        imagelink:response.data.results[characternumber-1].image,
    });

    
}
catch(error){
    console.log("koi baat nahi bhai sab padhe likhe nahi hote, ek baar phirse angreji mein likha condition padh ki kya number daalna tha field mein");
    res.redirect("/")
}
})

app.listen(port,()=>{
    console.log(`Server is running on port: ${port}`);
})
