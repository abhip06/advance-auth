import { NextFunction, Response } from "express";
import crypto from "crypto";
import { redisClient } from "../app";
import { UserAuthInfoRequest } from "../types";
import { ApiError } from "../utils/ApiError";

export const generateCSRFToken = async function (userId: string) {
    const csrfToken = crypto.randomBytes(32).toString();

    const csrfKey = `csrf:${userId}`;

    await redisClient.setEx(csrfKey, 3600, csrfToken);

    return csrfToken;
}

export const verifyCSRFToken = async function (req: UserAuthInfoRequest, res: Response, next: NextFunction) {
    try {
        if (req.method === "GET") {
            return next();
        }

        const userId = req.user?._id;

        if (!userId) {
            throw new ApiError(401, "User not Authenticated.");
        }

        const clientToken = req.headers["x-csrf-token"] || req.headers["csrf-token"] || req.headers["x-xsrf-token"];

        if (!clientToken) {
            return res.status(403).json({
                success: false,
                message: "CSRF token missing. Please refresh the page.",
                code: "CSRF_TOKEN_MISSING"
            });
        }

        const csrfKey = `csrf:${userId}`;

        const storedToken = await redisClient.get(csrfKey);

        if (!storedToken) {
            return res.status(403).json({
                success: false,
                message: "CSRF token expired. Please try again later.",
                code: "CSRF_TOKEN_EXPIRED"
            });
        }

        if (storedToken !== clientToken) {
            return res.status(403).json({
                success: false,
                message: "Invalid CSRF token. Please refresh the page.",
                code: "CSRF_TOKEN_INVALID"
            });
        }

        next();
    } catch (error) {
        console.log("CSRF verification error: ", error);
        throw new ApiError(500, "CSRF verification failed.");
    }
}

export const revokeCSRFToken = async function (userId: string) {
    const csrfKey = `csrf:${userId}`;

    await redisClient.del(csrfKey);
}

export const refreshCSRFToken = async function (userId: string) {
    await revokeCSRFToken(userId);

    return await generateCSRFToken(userId);
}