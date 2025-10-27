import jwt, { Secret } from "jsonwebtoken";
import { User } from "../models/user.model";
import { ApiError } from "./ApiError";
import { redisClient } from "../app";
import { generateCSRFToken, revokeCSRFToken } from "../middleware/csrf.middleware";
import crypto from "crypto";

interface IJwtPayload extends jwt.JwtPayload {
    _id: string;
}

export const generateAccessToken = async (userId: string, sessionId: string) => {
    const user = await User.findById(userId);

    if (!user) throw new ApiError(404, "Invalid UserID. Could'nt generate Access Token.");

    const accessToken = jwt.sign(
        {
            _id: userId,
            email: user.email,
            sessionId,
        },
        process.env.ACCESS_TOKEN_SECRET as Secret,
        {
            expiresIn: "12h"
        }
    );

    return accessToken;
}

export const generateAccessAndRefreshTokens = async (userId: string) => {
    try {
        const sessionId = crypto.randomBytes(16).toString();

        const user = await User.findById(userId);

        if (!user) throw new ApiError(404, "Invalid UserID. Could'nt generate Access and Refresh Token.");

        const accessToken = jwt.sign(
            {
                _id: userId,
                email: user.email,
                sessionId,
            },
            process.env.ACCESS_TOKEN_SECRET as Secret,
            {
                expiresIn: "12h"
            }
        );

        const refreshToken = jwt.sign(
            {
                _id: userId,
                sessionId,
            },
            process.env.REFRESH_TOKEN_SECRET as Secret,
            {
                expiresIn: "15d"
            }
        );

        const refreshTokenKey = `refresh_token:${user?._id}`;
        const activeSessionKey = `active_session:${user?._id}`;
        const sessionDataKey = `session:${sessionId}`;

        const existingSession = await redisClient.get(activeSessionKey);

        if (existingSession) {
            await redisClient.del(activeSessionKey);
            await redisClient.del(refreshTokenKey);
        }

        const sessionData = {
            userId: user?._id,
            sessionId,
            createdAt: new Date().toISOString(),
            lastActivity: new Date().toISOString(),
        };

        await redisClient.setEx(refreshTokenKey, 15 * 24 * 60 * 60, refreshToken);

        await redisClient.setEx(activeSessionKey, 15 * 24 * 60 * 60, sessionId);

        await redisClient.setEx(sessionDataKey, 15 * 24 * 60 * 60, JSON.stringify(sessionData));

        const csrfToken = await generateCSRFToken(userId);

        return { accessToken, refreshToken, csrfToken, sessionId };

    } catch (error) {
        throw new ApiError(500, "Something went wrong while generating Access and Refresh Token.");
    }
};

export const verifyRefreshToken = async (refreshToken: string) => {
    try {
        const decodedToken = jwt.verify(
            refreshToken,
            process.env.REFRESH_TOKEN_SECRET as Secret
        ) as IJwtPayload;

        if (!decodedToken) {
            throw new ApiError(401, "Invalid Refresh Token.");
        }

        const cachedToken = await redisClient.get(`refresh_token:${decodedToken?._id}`);

        if (refreshToken !== cachedToken) {
            throw new ApiError(401, "Refresh Token is expired or used.");
        }

        const activeSessionId = await redisClient.get(`active_session:${decodedToken?._id}`);

        if (activeSessionId !== decodedToken?.sessionId) {
            throw new ApiError(401, "Refresh Token is expired or used.");
        }

        const sessionData = await redisClient.get(`session:${decodedToken?.sessionId}`);

        if (!sessionData) {
            throw new ApiError(404, "Session data not found.");
        }

        const parsedSessionData = JSON.parse(sessionData);
        parsedSessionData.lastActivity = new Date().toISOString();

        await redisClient.setEx(
            `session:${decodedToken?.sessionId}`,
            15 * 24 * 60 * 60,
            JSON.stringify(sessionData)
        );

        return decodedToken;
    } catch (error) {
        console.log("Error while Verifying Refresh token.\n" + error);
        throw new ApiError(500, "Something went wrong while verifying Refresh token.");
    }
};

export const revokeRefreshToken = async (userId: string) => {
    const activeSessionId = await redisClient.get(`active_session:${userId}`);

    await redisClient.del(`refresh_token:${userId}`);
    await redisClient.del(`active_session:${userId}`);

    if (activeSessionId) {
        await redisClient.del(`session:${activeSessionId}`);
    }
    await revokeCSRFToken(userId);
};

export const isSessionActive = async (userId: string, sessionId: string) => {
    const activeSessionId = await redisClient.get(`active_session:${userId}`);
    return activeSessionId === sessionId;
};