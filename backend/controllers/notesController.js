const asyncErrorHandler = require("../middlewares/helpers/asyncErrorHandler");
const {
    createNote, getNoteById, updateNote, deleteNote, getAllNotes
} = require("../models/Note");
const ErrorHandler = require("../utils/errorHandler");


exports.createNewNote = asyncErrorHandler(async (req, res, next) => {
    const { author, title, content } = req.body;

    if(!author || !title || !content) {
        console.error("Author, Title and Content are required");
        return next(new ErrorHandler("Author, Title and Content are required", 400));
    }

    console.log("Creating new note with author: ${author}, title: ${title}, content: ${content}");
    const note = await createNote(author, title, content);

    console.log("Note created:", note);
    res.status(201).json({
        success: true,
        note,
    });
});

exports.getNoteDetails = asyncErrorHandler(async (req, res, next) => {
    console.log("Fetching note with id ${req.params.id}");
    const note = await getNoteById(req.params.id);
  

    if (!note) {
        console.error("Note with id ${req.params.id} not Found");
        return next(new ErrorHandler("Note Not Found", 404));
    }

    console.log("Note found:", note);
    res.status(200).json({
        success: true,
        note,
    });
});

exports.updateNoteDetails = asyncErrorHandler(async (req, res, next) => {
    const { title, content } = req.body;

    console.log("Updating note with id ${req.params.id} to title: ${title}, content: ${content}");
    const note = await updateNote(req.params.id, title, content);

    if (!note) {
        console.error("Note with id ${req.params.id} not Found");
        return next(new ErrorHandler("Note Not Found", 404));
    }

    console.log("Note updated:", note);
    res.status(200).json({
        success: true,
        note,
    });
});

exports.deleteNoteDetails = asyncErrorHandler(async (req, res, next) => {
    console.log("Deleting note with id ${req.params.id}");
    const note = await deleteNote(req.params.id);

    if (!note) {
        console.error("Note with id ${req.params.id} not Found");
        return next(new ErrorHandler("Note Not Found", 404));
    }

    console.log("Note deleted:", note);
    res.status(200).json({
        success: true,
        message: "Note Deleted Successfully",
    });
});

exports.getAllNotesDetails = asyncErrorHandler(async (req, res, next) => {
    console.log("Fetching all notes");
    const notes = await getAllNotes();

    console.log("All notes fetched:", notes);
    if(notes.length === 0) {
        console.log("No Notes Found");
    }

    res.status(200).json({
        success: true,
        notes,
    });
});