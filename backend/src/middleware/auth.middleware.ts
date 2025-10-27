import { NextFunction, Request, Response } from "express";
import jwt, { Secret } from "jsonwebtoken";
import { ApiError } from "../utils/ApiError";
import { UserAuthInfoRequest } from "../types";
import { User } from "../models/user.model";
import { redisClient } from "../app";
import { isSessionActive } from "../utils/generateToken";
import { ApiResponse } from "../utils/ApiResponse";

interface IJwtPayload extends jwt.JwtPayload {
    _id: string;
}

export const verifyJWT = async (req: UserAuthInfoRequest, res: Response, next: NextFunction) => {
    try {
        const token: string = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "");

        if (!token) return next(new ApiError(401, "Unauthorized Request."));

        const decodedToken = jwt.verify(token, process.env?.ACCESS_TOKEN_SECRET as Secret) as IJwtPayload;

        if (!decodedToken) return next(new ApiError(400, "Access Token Expired."));

        const activeSession: boolean = await isSessionActive(
            decodedToken?._id,
            decodedToken?.sessionId
        );

        if (!activeSession) {
            return res
                .status(401)
                .clearCookie("accessToken")
                .clearCookie("refreshToken")
                .clearCookie("csrfToken")
                .json(
                    new ApiError(401, "Session expired. You have been logged out from other devices.")
                );
        }

        const cacheUser = await redisClient.get(`user:${decodedToken?._id}`);

        if (cacheUser) {
            req.user = JSON.parse(cacheUser);
            req.sessionId = decodedToken?.sessionId;
            return next();
        }

        const user = await User.findById(decodedToken?._id).select("-password");

        if (!user) return next(new ApiError(404, "No user found with provided user ID"));

        await redisClient.setEx(`user:${user?._id}`, 3600, JSON.stringify(user));

        req.user = user;
        req.sessionId = decodedToken?.sessionId;

        next();

    } catch (error) {
        console.log("AUTH ERROR: ", error);
        return next(new ApiError(401, "Invalid Access Token."));
    }
}

export const authorizedAdmin = async function (req: UserAuthInfoRequest, res: Response, next: NextFunction) {
    const user = req.user;

    if (user?.role !== "ADMIN") {
        throw new ApiError(401, "You are not allowed to access this resource.");
    }

    next();
}