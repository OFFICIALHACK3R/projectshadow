// Expandable AI Agent Core
module.exports = {
  run(task, tools) {
    if (tools[task.tool]) {
      return tools[task.tool](task.input);
    }
    return 'Tool not available';
  }
};
