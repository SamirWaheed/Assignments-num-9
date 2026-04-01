import { Router } from "express";
import * as noteService from './note.service.js'

import  {authenticate}  from "../../middlewares/index.js";
const noteRouter = Router();


noteRouter.post('/new-note',authenticate,async(req,res,next)=>{
    const usrId = req.user.id
    const result = await noteService.singleNote(usrId,req.body) 
    return res.status(201).json({message:"Add new Note Successfully " , result} )
});

noteRouter.patch('/update/:id',authenticate,async(req,res,next)=>{
   const usrId = req.user.id
    const result = await noteService.updateNote(usrId,req.params.id,req.body) 
    return res.status(201).json({message:"update Note Successfully " , result} )
})
noteRouter.put('/replace/:id',authenticate,async(req,res,next)=>{
    console.log(req.body)
    const usrId = req.user.id
    const result = await noteService.replace(usrId,req.params.id,req.body) 
    return res.status(201).json({message:"replace Note Successfully " , result} )
});

noteRouter.patch('/all-notes',authenticate,async(req,res,next)=>{
    console.log(req.body)
    const usrId = req.user.id
    const result = await noteService.updateAllTitles({ ...req.body, user: usrId });
    return res.status(201).json({message:"Update All User Notes Successfully",updateCount:result.modifiedCount})
});

noteRouter.delete("/delete/:noteId", authenticate, async(req,res,next)=>{
    const usrId = req.user.id
    const result = await noteService.deleteNote(req.params.noteId, { user: usrId });
    res.status(200).json({message : "Note Deleted Successfully", result: result})
});

noteRouter.get("/paginate-notes",authenticate,async (req,res,next)=>{

    const page = parseInt(req.query.page)?? 1;
    const limit = parseInt(req.query.limit)?? 10;
    const usrId = req.user.id
    const result = await noteService.paginationNotes(page,limit,usrId);
    res.status(200).json({message:"Done",UserNotes:result})

});

noteRouter.get("/get-note/:noteId",authenticate,async (req,res,next)=>{
    const noteId = req.params.noteId
    const usrId = req.user.id

    const result = await noteService.getNote(noteId,usrId);

    res.status(200).json({message:"Done",notes:result})

});


noteRouter.get('/note-content',authenticate,async (req,res,next)=>{

    const usrId = req.user.id
    const content = req.query.content
    
     const result = await noteService.noteWithContent(usrId,content);
      res.status(200).json({message:"Done",result})
})


noteRouter.get("/note-with-user",authenticate,async (req,res,next)=>{
   
    const usrId = req.user.id

    const result = await noteService.noteWithUser(usrId);

    res.status(200).json({message:"Done",result})

});


//10
noteRouter.get('/aggregate',authenticate,async (req,res,next)=>{

    const usrId = req.user.id
    const title = req.query.title
    
     const result = await noteService.aggregate(usrId,title);
      res.status(200).json({message:"Done",result})
})

//11
noteRouter.delete('/delete',authenticate,async (req,res,next)=>{
    const usrId = req.user.id
    const result = await noteService.deleteAllUserNotes(req.body);

    res.status(200).json({message:"Done",result})

})

export default noteRouter;