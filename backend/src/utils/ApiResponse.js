/**
 * Standardised API response wrapper.
 * Every successful response follows: { success, statusCode, message, data }
 */
class ApiResponse {
  constructor(statusCode, data, message = "Success") {
    this.success = statusCode < 400;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
  }
}

export default ApiResponse;
