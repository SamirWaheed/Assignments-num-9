import mongoose from 'mongoose';
import {
    Note
} from '../../database/models/index.js'

export const singleNote = async (userId, body) => {

    const {
        title,
        content
    } = body;
    const noteResult = await Note.create({
        title,
        content,
        user: userId
    });
    return noteResult
}

export const updateNote = async (userId, _id, body) => {

    const {
        content,
        title
    } = body;

    const note = await Note.findByIdAndUpdate(_id, {
        content,
        title
    }, {
        new: true
    })
    if (!note) {
        throw new Error("Note Not Found", {
            cause: { query: 404 }
        })
    }   
    if (note.user.toString() !== userId) {
        throw new Error("You Haven't Permission to do it", {
            cause: {
                status: 409 }
        })
    }
    return note
};

export async function replace(userId, _id, body) {

    const {
        content,
        title,
        user
    } = body;

    const result = await Note.findOneAndReplace({
        _id
    }, {
        content,
        title,
        user
    }, {

    });
    if (!result) {
        throw new Error("Note Not Found", {
            cause: {    
                status: 404 }
        })
    }
    if (result.user.toString() !== userId) {
        throw new Error("You Haven't Permission to do it", {
            cause: {
                status: 409 }
        })
    }
    return result;
}

export async function updateAllTitles(usrId, body) {

    const {
        title
    } = body;

    if (!title) {
        throw new Error("Title is required", {
            cause: {
                status: 400
            }
        });
    }

    const result = await Note.updateMany({
        user: usrId
    }, {
        title
    }, {
        runValidators: true
    });

    if (result.matchedCount == 0) {
        throw new Error("Don't found any user ", {
            cause: {
                status: 404
            }
        })
    }
   
    return result;
};

export async function deleteNote(noteId, usrId) {
   
    const _id = noteId
    // if userId !== userId in Db ===> error
   

    const note = await Note.findById(_id);

    if (!note) {
        throw new Error("Note Not Found", {
            cause: {
                status: 404
            }
        })
    }

    if (note.user.toString() !== usrId) {
        throw new Error("You Haven't Permission to do it", {
            cause: {
                status: 409
            }
        })
    }

    return await note.deleteOne()


};


export async function paginationNotes(page, limit, usrId) {

    if (page == undefined || page >= 300 || page < 0 || limit <= 0) {

        throw new Error("Invalid Input ,Check page Count or limit input", {
            cause: {
                status: 400
            }
        })
    }
    const skip = limit * (page - 1);

    const result = await Note.find({
        user: usrId
    }).skip(skip).limit(limit).sort({
        createdAt: -1
    });

   if (result.length == 0) {
        throw new Error("Don't found any user ", {
            cause: {status: 404}
        })
    }
    return {
        result,
        currentPage: page
    }
}

export async function getNote(noteId, userId) {

    const note = await Note.findOne({
        _id: noteId,
        user: userId
    });
    if (!note) {
        throw new Error("Note Not Found", {
            cause: {status: 404}
        })
    }   
    if (note.user.toString() !== userId) {
        throw new Error("You Haven't Permission to do it", {
            cause: { status: 409 }
        })
    }
    return note
}



    export async function noteWithContent (userId, content){

        if(!content){
            throw new Error ("Invalid Input",{cause:{status:400}});
        }
        const result = await Note.find({user:userId,content});
        if(result.length ==0) {
             throw new Error ("Not found Note with this content",{cause:{status:404}});
        }
        if(result[0].user.toString() !== userId){
            throw new Error("You Haven't Permission to do it", {
                cause: { status: 409 }
            })
        }
        return result
    }


export async function noteWithUser (userId){

    const result = await Note.find({user:userId},{
        _id:0,
        title:1,
        createdAt:1,
        user:1
    }).populate({
        path:"user",
        select: "email"
    })
    if(result.length ==0) { 
        throw new Error ("Not found Note with this user",{cause:{status:404}});
    }
    if(result[0].user._id.toString() !== userId){
        throw new Error("You Haven't Permission to do it", {
            cause: { status: 409 }
        })
    }

    return result
}



export async function aggregate(userId,title) {

    const result = await Note.aggregate([{
            $match: {
                title:title,
                user:new mongoose.Types.ObjectId(userId)
            }
        },
        {
            $lookup: {
                from: "users",
                localField: "user",
                foreignField: "_id",
                as: "userInfo"
            }
        },
        {
            $unwind:"$userInfo"
        },
        {
            $project: {
                title: 1,
                content: 1,
                "userInfo.email": 1,
                "userInfo.firstName": 1,
               

            }
        }
    ])
     if(result[0].userInfo._id.toString() !== userId){
        throw new Error("You Haven't Permission to do it", {
            cause: { status: 409 }
        })
    }

    if (result.length === 0) {
        return res.status(404).json({
            message: "No notes found for this user"
        });
    }

       
    return result
}


export async function deleteAllUserNotes(userId) {
    
    const result = await Note.deleteMany({
        user: userId
    });
    if(result[0].user.toString() !== userId){
        throw new Error("You Haven't Permission to do it", {
            cause: { status: 409 }
        })
    }
    if (result.deletedCount === 0) {
        throw new Error("No notes found to delete", {
            cause: {
                status: 404
            }
        });
    }
    
    return result;
}