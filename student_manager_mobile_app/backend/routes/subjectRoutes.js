
const database=require('../database');
const express = require('express');

const router=express.Router();

router.get("/subjects", async (req,res)=>{

    try{

        const [rows]= await database.query(`SELECT id,subject_name, DATE_FORMAT(exam_date,'%d.%m.%Y') as exam_date FROM exams`);

        res.json(rows);

    }catch(err){

        console.error();
        res.status(501).json({message: "Error in database fetching subjects"});
    }
})


router.post("/subjects/create",async (req,res)=>{

    try{

        const {subjectName,examDate}=req.body;

        if(!subjectName || !examDate){

             return res.status(401).json({message: "Missing data"});
        }

        const [result]= await database.query("INSERT INTO exams (subject_name,exam_date) VALUES (?,?)",[subjectName,examDate]);
        
        res.status(201).json({message: "Subject created!"});

    }catch(err){

        res.status(501).json({message:"Error saving subject in database"});
    }
})


module.exports=router;
