import express from 'express';

const app = express();
const port = 3000;

app.use(express.static('D:/Web Dev/project/Clone'));
app.use(express.static('D:/Web Dev/project/auth'));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res)=>{
    res.sendFile('D:\\Web Dev\\project\\Clone\\Netflix.html');
});
app.get("/sign-in", (req, res)=>{
    res.sendFile('D:\\Web Dev\\project\\auth\\auth.html');
});
app.post("/user", (req, res)=>{
    console.log(req.body);
    const input = req.body
    if( input.password == 'Hsra8394'){
      res.redirect("https://www.anikai.to/")
    } else{
      res.redirect("https://www.youtube.com/")
    }
});

app.listen(port, () => {
  console.log(`Server listening on port http://localhost:${port}`);
});