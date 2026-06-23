const notesDictionary = {};

class Note {
    id;
    author;
    createdAt;
    updatedAt;
    title;
    content;

    constructor(author, title, content) {
        this.id = crypto.randomUUID();
        this.author = author;
        this.createdAt = new Date();
        this.updatedAt = new Date();
        this.title = title;
        this.content = content;
    }
}

exports.createNote = async(author, title, content) => {
    const note = new Note(author, title, content);
    notesDictionary[note.id] = note;
    return note;
}

exports.getNoteById = async(id) => {
    return notesDictionary[id];
}

exports.updateNote = async(id, title, content) => {
    const note = notesDictionary[id];
    if (note) {
        note.title = title;
        note.content = content;
        note.updatedAt = new Date();
        notesDictionary[id] = note;
    }
    return note;
}

exports.deleteNote = async(id) => {
    const note = notesDictionary[id];
    if (note) {
        delete notesDictionary[id];
    }
    return note;
}

exports.getAllNotes = async() => {
    return Object.values(notesDictionary);
}



