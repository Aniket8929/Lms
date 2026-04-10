/**
 * Send a standardized JSON response to the client
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {boolean} isSuccess - Whether the operation was successful
 * @param {string} message - Response message
 * @param {*} responseData - Response data payload
 * @returns {Object} JSON response
 */
function sendResponse(res, statusCode, isSuccess, message, responseData = null) {
  if (!res) {
    console.error("Response object not available");
    return;
  }

  const responseBody = {
    success: isSuccess,
    message,
    ...(responseData && { data: responseData })
  };

  return res.status(statusCode).json(responseBody);
}

export default sendResponse;
