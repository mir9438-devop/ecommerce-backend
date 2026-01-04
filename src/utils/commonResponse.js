const HttpCodes = require('./httpCodes');

const CommonResponse = async (res, error, result) => {
    if (error) {
        console.error("CommonResponse Error:", error);
        return res.status(HttpCodes.INTERNAL_SERVER_ERROR).json({
            status: HttpCodes.API_FAILURE,
            msg: "InternalServerError",
            code: HttpCodes.INTERNAL_SERVER_ERROR,
            data: {}
        });
    }

    const statusCode = result?.code || HttpCodes.OK;
    return res.status(statusCode).json(result);
};

module.exports = { CommonResponse };
