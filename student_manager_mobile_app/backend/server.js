require("dotenv").config();
const express = require("express");
const connection = require("./database");

const subjectRoutes=require('../backend/routes/subjectRoutes');

const app=express();
app.use(express.json());


connection.connect((err) => {
  if (err) {
    console.error('Neuspješno spajanje na bazu:', err.message);
  } else {
    console.log('Uspješno spojeno na bazu!');
  }
});


app.use("/",subjectRoutes);

const PORT=process.env.PORT || 6000;

app.listen(PORT,"0.0.0.0",()=>{

    console.log(`App listening on http://localhost:${PORT}`);
})

