const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ['note', 'todo', 'journal', 'idea', 'bookmark'], default: 'note' },
  content: String,
  pinned: { type: Boolean, default: false },

  // todo
  todos: [{ text: String, completed: Boolean }],

  // journal
  journalDate: { type: Date, default: Date.now },
  mood: { type: String, enum: ['great', 'good', 'okay', 'bad', 'awful'], default: 'good' },

  // idea
  tags: [String],
  status: { type: String, enum: ['raw', 'developing', 'ready'], default: 'raw' },

  // bookmark
  url: String,
  favicon: String,

}, { timestamps: true });

module.exports = mongoose.model('Note', NoteSchema);