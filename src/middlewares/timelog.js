export default function timelog(req, res, next) {
    console.log(
        `route: ${req.originalUrl}, time: ${new Date().toLocaleString("es-NI")}`,
    );
    next();
}
