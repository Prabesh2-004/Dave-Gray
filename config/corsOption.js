import allowedUrl from "./allowedOrigin.js";

const corsOption = {
    origin: (origin, callback) => {
        if(allowedUrl.indexOf(origin) !== -1 || !origin) {
            callback(null, true)
        } else {
            callback(new Error('Not allowed by cors'))
        }
    },
    Credential: true
}

export default corsOption