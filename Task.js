const mongoose = require('mongoose');

// Blueprint - ഓരോ task-ലും എന്തൊക്കെ fields ഉണ്ടാവണം എന്ന് പറയുന്നു
const taskSchema = new mongoose.Schema({
  title: {
    type: String,       // title എപ്പോഴും text ആയിരിക്കണം
    required: true       // title ഇല്ലാതെ ഒരു task save ചെയ്യാൻ പറ്റില്ല
  },
  completed: {
    type: Boolean,       // true അല്ലെങ്കിൽ false മാത്രം
    default: false        // പുതിയ task ഉണ്ടാക്കുമ്പോൾ, default ആയി "not completed"
  }
});

// ഈ schema-യെ ഒരു "Model" ആക്കുന്നു - ഇത് ഉപയോഗിച്ചാണ് database-ൽ tasks add/find/delete ചെയ്യുന്നത്
const Task = mongoose.model('Task', taskSchema);

module.exports = Task;