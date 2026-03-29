const fs = require('fs');
const path = require('path');

window.fileApis = {
  readFileContent: (filePath) => {
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      return {
        success: true,
        content: content,
        fileName: path.basename(filePath),
        filePath: filePath
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  },
  
  getFileInfo: (filePath) => {
    try {
      const stats = fs.statSync(filePath);
      return {
        size: stats.size,
        isFile: stats.isFile(),
        isDirectory: stats.isDirectory()
      };
    } catch (error) {
      return {
        error: error.message
      };
    }
  }
};
