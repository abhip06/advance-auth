import { CookieOptions, NextFunction, Request, Response } from "express";
import sanitize from "mongo-sanitize";
import { asyncHandler } from "../utils/asyncHandler";
import { loginUserValidation, registerUserValidation } from "../validations/user.validations";
import { ApiError } from "../utils/ApiError";
import { ZodIssue } from "zod/v3";
import { User } from "../models/user.model";
import { ApiResponse } from "../utils/ApiResponse";
import { redisClient } from "../app";
import bcrypt from "bcrypt";
import crypto from "crypto";
import sendMail from "../utils/sendMail";
import { getOtpHtml, getVerifyEmailHtml } from "../utils/htmlOtp";
import { generateAccessAndRefreshTokens, generateAccessToken, revokeRefreshToken, verifyRefreshToken } from "../utils/generateToken";
import { UserAuthInfoRequest } from "../types";
import { generateCSRFToken } from "../middleware/csrf.middleware";

const accessTokenOptions: CookieOptions = {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: 12 * 60 * 60 * 1000
};

const refreshTokenOptions: CookieOptions = {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    maxAge: 15 * 24 * 60 * 60 * 1000
};

const csrfTokenOptions: CookieOptions = {
    httpOnly: false,
    secure: true,
    sameSite: "none",
    maxAge: 60 * 60 * 1000
};

export const verifyEmailByToken = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { token } = req.params;

    if (!token) {
        return next(new ApiError(404, "Verification token is missing."));
    }

    const verificationKey = `verify:${token}`;

    const userData = await redisClient.get(verificationKey);

    if (!userData) {
        return next(new ApiError(400, "Verification link is expired."));
    }

    const parsedData = JSON.parse(userData);

    await redisClient.del(verificationKey);

    const existedUser = await User.findOne({ email: parsedData?.email });

    if (existedUser) {
        return next(new ApiError(409, "Please Verify your Email to create your account."));
    }

    const user = await User.create({
        firstName: parsedData.firstName,
        lastName: parsedData.lastName,
        email: parsedData.email,
        phoneNo: parsedData.phoneNo,
        password: parsedData.password
    });

    return res
        .status(200)
        .json(
            new ApiResponse(
                201,
                {
                    _id: user._id,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    phoneNo: user.phoneNo,
                },
                "Email verified successfully. Your account has been created."
            )
        );
});

export const verifyByOtp = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const { email, otp } = req.body;

    if (!email || !otp) {
        return next(new ApiError(400, "Necessary details not provided for OTP verification."));
    }

    const otpKey = `otp:${email}`;

    const getOtpString = await redisClient.get(otpKey);

    if (!getOtpString) {
        return next(new ApiError(404, "OTP String not found."));
    }

    const otpValue = JSON.parse(getOtpString);

    if (otpValue !== otp) {
        return next(new ApiError(400, "Wrong OTP provided."));
    }

    await redisClient.del(otpKey);

    const user = await User.findOne({ email });

    if (!user) {
        return next(new ApiError(400, "Requested user not found."));
    }

    const { accessToken, refreshToken, csrfToken, sessionId } = await generateAccessAndRefreshTokens(user._id);



    return res
        .status(200)
        .cookie("accessToken", accessToken, accessTokenOptions)
        .cookie("refreshToken", refreshToken, refreshTokenOptions)
        .cookie("csrfToken", csrfToken, csrfTokenOptions)
        .json(
            new ApiResponse(
                200,
                {
                    user: {
                        _id: user._id,
                        firstName: user.firstName,
                        lastName: user.lastName,
                        email,
                        phoneNo: user.phoneNo,
                        role: user.role,
                        createdAt: user.createdAt,
                        updatedAt: user.updatedAt
                    },
                    sessionInfo: {
                        sessionId,
                        loginTime: new Date().toISOString(),
                        csrfToken
                    }
                },
                "Logged In Successfully."
            )
        );
});

export const registerUser = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const {
        firstName,
        lastName,
        email,
        phoneNo,
        password
    }: {
        firstName: string;
        lastName: string;
        email: string;
        phoneNo: string;
        password: string;
    } = sanitize(req.body);

    const validateData = registerUserValidation.safeParse({
        firstName,
        lastName,
        email,
        phoneNo,
        password
    });

    if (!validateData.success) {
        return next(new ApiError(400, "Validation error", validateData.error.issues as ZodIssue[]));
    }

    const rateLimitKey = `register-rate-limit:${req.ip}:${email}`;

    if (await redisClient.get(rateLimitKey)) {
        return next(new ApiError(429, "Too many requests. Try again later."));
    }

    const existedUser = await User.findOne({ email });

    if (existedUser) {
        return next(new ApiError(409, "You already have an account. Please login."));
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const emailVerificationToken = crypto.randomBytes(32).toString("hex");

    const verificationKey = `verify:${emailVerificationToken}`;

    const userData = JSON.stringify({
        firstName,
        lastName,
        email,
        phoneNo,
        password: hashedPassword,
    });

    await redisClient.set(verificationKey, userData, { EX: 300 });

    const subject = "Verify your Email for Account creation.";
    const html = getVerifyEmailHtml({ email, token: emailVerificationToken });

    await sendMail({ email, subject, html });

    await redisClient.set(rateLimitKey, "true", { EX: 60 });

    return res
        .status(200)
        .json(
            new ApiResponse(200, {}, "A verification link has been sent to your email. Please check your Inbox.")
        );
});

export const loginUser = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const {
        email,
        password
    }: {
        email: string;
        password: string;
    } = sanitize(req.body);

    const validateData = loginUserValidation.safeParse({
        email,
        password
    });

    if (!validateData.success) {
        return next(new ApiError(400, "Validation error", validateData.error.issues as ZodIssue[]));
    }

    const rateLimitKey = `login-rate-limit:${req.ip}:${email}`;

    if (await redisClient.get(rateLimitKey)) {
        return next(new ApiError(429, "Too many requests. Try again later."));
    }

    const user = await User.findOne({ email });

    if (!user) {
        return next(new ApiError(400, "Invalid email or password."));
    }

    const isCorrectPassword = await bcrypt.compare(password, user.password);

    if (!isCorrectPassword) {
        return next(new ApiError(400, "Invalid email or password."));
    }

    const otp = Math.floor(100000 + Math.random() * 90000).toString();

    const otpKey = `otp:${email}`;

    await redisClient.set(otpKey, JSON.stringify(otp), { EX: 120 });

    const subject = "OTP for verification.";

    const html = getOtpHtml({ email, otp });

    await sendMail({ email, subject, html });

    await redisClient.set(rateLimitKey, "true", { EX: 60 });

    return res
        .status(200)
        .json(
            new ApiResponse(200, {}, "An OTP has been sent to your email. Please check your Inbox.")
        );
});

export const logoutUser = asyncHandler(async (req: UserAuthInfoRequest, res: Response, next: NextFunction) => {

    const userId = req.user?._id;

    await revokeRefreshToken(userId!);

    await redisClient.del(`user:${userId}`);

    return res
        .status(200)
        .clearCookie("accessToken", accessTokenOptions)
        .clearCookie("refreshToken", refreshTokenOptions)
        .clearCookie("csrfToken", csrfTokenOptions)
        .json(
            new ApiResponse(200, {}, "Logout successfully.")
        );
});

export const getCurrentUser = asyncHandler(async (req: UserAuthInfoRequest, res: Response, next: NextFunction) => {
    const sessionId = req?.sessionId;

    const sessionData = await redisClient.get(`session:${sessionId}`);

    let sessionInfo = null;

    if (sessionData) {
        const parsedSessionData = JSON.parse(sessionData);

        sessionInfo = {
            sessionId,
            loginTime: parsedSessionData.createdAt,
            lastActivity: parsedSessionData.lastActivity,
        }
    }
    res
        .status(200)
        .json(
            new ApiResponse(
                200,
                {
                    user: {
                        _id: req?.user?._id,
                        firstName: req?.user?.firstName,
                        lastName: req?.user?.lastName,
                        email: req?.user?.email,
                        phoneNo: req?.user?.phoneNo,
                        role: req?.user?.role,
                        createdAt: req?.user?.createdAt,
                        updatedAt: req?.user?.updatedAt
                    },
                    sessionInfo,
                },
                "User Info fetched successfully"
            )
        );
});

export const refreshAccessToken = asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const incommingRefreshToken = req.cookies.refreshToken;

    if (!incommingRefreshToken) return next(new ApiError(404, "Could not get Refresh Token. It might get expired. Please login."));

    const verifiedRefreshToken = await verifyRefreshToken(incommingRefreshToken);

    if (!verifiedRefreshToken) {
        res.clearCookie("accessToken");
        res.clearCookie("refreshToken");
        res.clearCookie("csrfToken");

        next(new ApiError(401, "Session expired. Please login."));
    }

    const accessToken = await generateAccessToken(verifiedRefreshToken?._id, verifiedRefreshToken?.sessionId);

    res
        .status(200)
        .cookie("accessToken", accessToken, accessTokenOptions)
        .json(
            new ApiResponse(200, {}, "Access token refreshed successfully.")
        );
});

export const refreshCSRFToken = asyncHandler(async (req: UserAuthInfoRequest, res: Response, next: NextFunction) => {
    const userId = req.user?._id;

    const newCSRFToken = await generateCSRFToken(userId!);

    res
        .status(200)
        .cookie("csrfToken", newCSRFToken, csrfTokenOptions)
        .json(
            new ApiResponse(200, {}, "CSRF Token refreshed successfully.")
        );
});

export const getAllUsers = asyncHandler(async (req: UserAuthInfoRequest, res: Response, next: NextFunction) => {
    const users = await User.find();

    let responseMessage = "";

    if (users === null || users.length === 0) {
        return next(new ApiError(404, "No users found."));
    }

    res
        .status(200)
        .json(
            new ApiResponse(200, users, "All users fetched successfully.")
        );
});