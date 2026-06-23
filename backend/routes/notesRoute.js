const express = require('express');
const { createNewNote, getNoteDetails, updateNoteDetails, deleteNoteDetails, getAllNotesDetails } = require('../controllers/notesController');

const router = express.Router();

router.route('/').post(createNewNote).get(getAllNotesDetails);

router.route('/:id').get(getNoteDetails)
.put(updateNoteDetails)
.delete(deleteNoteDetails);

module.exports = router;