
interface IVerifyOtp {
    email: string;
    otp: string;
}

interface IVerifyToken {
    email: string;
    token: string;
}

export const getOtpHtml = ({ email, otp }: IVerifyOtp) => {
    const appName = process.env.APP_NAME || "AI Hub";

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${appName} Verification Code</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">

    <table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f4f4f4; padding: 20px;">
        <tr>
            <td align="center">
                <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); padding: 40px 20px;">
                    <tr>
                        <td align="center" style="padding-bottom: 20px;">
                            <h1 style="color: #333333; font-size: 24px; font-weight: 600; margin: 0;">Verify your account</h1>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding-bottom: 20px;">
                            <p style="color: #555555; font-size: 16px; line-height: 1.5; margin: 0;">
                                Hi ${email},
                            </p>
                            <p style="color: #555555; font-size: 16px; line-height: 1.5; margin: 10px 0;">
                                Please use the following code to complete your verification.
                                This code is valid for 2 minutes.
                            </p>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding: 20px; background-color: #f0f8ff; border-radius: 6px;">
                            <div style="font-size: 40px; font-weight: 700; color: #007bff; letter-spacing: 5px; user-select: text;">
                                ${otp}
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td align="center" style="padding-top: 20px;">
                            <p style="color: #888888; font-size: 14px; margin: 0;">
                                If you did not request this, please ignore this email.
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
        <tr>
            <td align="center" style="padding-top: 30px;">
                <p style="font-size: 12px; color: #888888;">&copy; 2025 - Made with ❤️ by Abhinav.</p>
            </td>
        </tr>
    </table>
</body>
</html>`;

    return html;
}

export const getVerifyEmailHtml = ({ email, token }: IVerifyToken) => {
    const appName = process.env.APP_NAME || "AI Hub";
    const baseUrl = process.env.FRONTEND_URL || "http://localhost:5173";

    const verificationUrl = `${baseUrl.replace(/\/+$/, "")}/verify/token/${encodeURIComponent(token)}`;

    const html = `<!DOCTYPE html>

<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${appName} Email Verification</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">

<!-- Outer Table (Background and Alignment) -->
<table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f4f4f4; padding: 20px;">
    <tr>
        <td align="center">
            <!-- Main Content Container -->
            <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); padding: 40px 20px;">
                <tr>
                    <td align="center" style="padding-bottom: 20px;">
                        <h1 style="color: #333333; font-size: 24px; font-weight: 600; margin: 0;">Verify your email</h1>
                    </td>
                </tr>
                <tr>
                    <td align="center" style="padding-bottom: 20px;">
                        <p style="color: #555555; font-size: 16px; line-height: 1.5; margin: 0;">
                            Hi ${email},
                        </p>
                        <p style="color: #555555; font-size: 16px; line-height: 1.5; margin: 10px 0;">
                            Thank you for signing up! Please click the button below to instantly verify your email address and activate your account.
                        </p>
                    </td>
                </tr>
                <tr>
                    <td align="center" style="padding: 20px 0;">
                        <!-- Call to Action Button (The critical link) -->
                        <table border="0" cellspacing="0" cellpadding="0" style="margin: auto;">
                            <tr>
                                <td align="center" style="border-radius: 5px;" bgcolor="#007bff">
                                    <a href=${verificationUrl} target="_blank" style="font-size: 18px; font-weight: bold; font-family: Arial, sans-serif; text-decoration: none; color: #ffffff; background-color: #007bff; border: 1px solid #007bff; border-radius: 5px; padding: 15px 30px; display: inline-block;">
                                        Verify Email
                                    </a>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <tr>
                    <td align="center" style="padding-top: 20px;">
                        <p style="color: #888888; font-size: 14px; margin: 0;">
                            If the button above doesn't work, copy and paste this link into your browser:
                        </p>
                        <!-- Fallback Link (Must also contain the variable) -->
                        <p style="color: #007bff; font-size: 12px; word-break: break-all; margin: 10px 0;">
                            <a href=${verificationUrl} style="color: #007bff; text-decoration: underline;">${verificationUrl}</a>
                        </p>
                    </td>
                </tr>
                <tr>
                    <td align="center" style="padding-top: 15px;">
                        <p style="color: #a0a0a0; font-size: 13px; margin: 0;">
                            This link is valid for a limited time. If you didn't request this verification, you can safely ignore and delete this email.
                        </p>
                    </td>
                </tr>
            </table>
        </td>
    </tr>
    <tr>
        <!-- Custom Footer -->
        <td align="center" style="padding-top: 30px;">
            <p style="font-size: 12px; color: #888888;">&copy; 2025 - Made with ❤️ by Abhinav.</p>
        </td>
    </tr>
</table>

</body>
</html>`;

    return html;
}