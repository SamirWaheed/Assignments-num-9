export default  function globalErrorHandler(err, req, res, next) {
    console.error(err);
    res.status(err?.cause?.status || 500).json({
        message: err.message || "Internal Server Error",
        success: false,
    });
}