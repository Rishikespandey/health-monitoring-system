// middleware/errorHandler.js

const errorHandler = (err, req, res, next) => {
    console.error(err); // Log the error details to the console (or you can use a logging service like Winston)
    
    // Send a generic error message to the client
    res.status(500).json({
      message: 'Something went wrong!',
      error: err.message || 'Internal Server Error',
    });
  };
  
  module.exports = errorHandler;
  