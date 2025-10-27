import mongoose, { Document } from "mongoose";
import { IUserInfo } from "../types";

interface UserModel extends IUserInfo, Document{
    _id: string;
};

const userSchema = new mongoose.Schema<UserModel>(
    {
        firstName: {
            type: String,
            required: true,
            trim: true
        },
        lastName: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            unique: true,
            required: true,
            trim: true
        },
        phoneNo: {
            type: String,
            unique: true,
            required: true,
        },
        role: {
            type: String,
            default: "USER"
        },
        password: {
            type: String,
            required: true,
            min: [8, "Password should contain atleast 8 characters"]
        }
    },
    { timestamps: true }
);

export const User = mongoose.model<UserModel>("User", userSchema);