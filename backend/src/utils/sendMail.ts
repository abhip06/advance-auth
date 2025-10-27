import {createTransport} from "nodemailer";
import { AttachmentLike } from "nodemailer/lib/mailer";
import { Readable } from "stream";

interface IEmailReceive{
    email: string;
    subject: string;
    html: string | Readable | AttachmentLike | undefined;
}

const sendMail = async({email, subject, html}: IEmailReceive) =>{
    const transport = createTransport({
        host: "smtp.gmail.com",
        port: 465,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASSWORD,
        },
    });

    await transport.sendMail({
        from: process.env.SMTP_USER,
        to: email,
        subject,
        html,
    });
}

export default sendMail;