
class HttpResponseHelper {
    success(data) {
        return {
            "message": "success",
            "status": 200,
            "data": data
        }
      }
    
      failure(message, statusCode = 500) {
        return {
            "message": message,
            "status": statusCode,
        }
      }
}

module.exports = new HttpResponseHelper();