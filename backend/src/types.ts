import { NextFunction, Request, Response } from "express";

export interface IUserInfo {
    _id?: string;
    firstName: string;
    lastName: string;
    username: string;
    email: string;
    phoneNo: string;
    role: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface UserAuthInfoRequest extends Request {
    user?: IUserInfo;
    sessionId?: string;
}

export type ControllerType = (
    req: UserAuthInfoRequest,
    res: Response,
    next: NextFunction
) => Promise<Response<any, Record<string, any>> | void>