import nodemailer from 'nodemailer';
import {WELCOME_EMAIL_TEMPLATE, NEWS_SUMMARY_EMAIL_TEMPLATE} from "@/lib/nodemailer/templates";

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.NODEMAILER_EMAIL,
        pass: process.env.NODEMAILER_PASSWORD,
    }
})

// Verification test on initialization
transporter.verify(function (error, success) {
  if (error) {
    console.error("NODEMAILER: Transport verification failed - credentials might be missing or incorrect:", error);
  } else {
    console.log("NODEMAILER: Server is ready to take our messages");
  }
});

export const sendWelcomeEmail = async ({ email, name, intro }: WelcomeEmailData) => {
    if(!process.env.NODEMAILER_EMAIL || !process.env.NODEMAILER_PASSWORD) {
        console.error("NODEMAILER: Skipped sending welcome email because of missing credentials.");
        return;
    }

    try {
        const htmlTemplate = WELCOME_EMAIL_TEMPLATE
            .replace('{{name}}', name)
            .replace('{{intro}}', intro);

        const mailOptions = {
            from: `"Signalist Intelligence" <${process.env.NODEMAILER_EMAIL}>`,
            to: email,
            subject: `Welcome to Signalist, ${name}`,
            text: `Welcome to Signalist. Your market intelligence portal is now active. ${intro}`,
            html: htmlTemplate,
        }

        const info = await transporter.sendMail(mailOptions);
        console.log("NODEMAILER: Welcome email sent successfully:", info.messageId);
        return info;
    } catch (e) {
        console.error("NODEMAILER: Failed to send welcome email:", e);
        throw e;
    }
}

export const sendNewsSummaryEmail = async (
    { email, date, newsContent }: { email: string; date: string; newsContent: string }
): Promise<void> => {
    if(!process.env.NODEMAILER_EMAIL || !process.env.NODEMAILER_PASSWORD) {
        console.error("NODEMAILER: Skipped sending news summary email because of missing credentials.");
        return;
    }

    try {
        const htmlTemplate = NEWS_SUMMARY_EMAIL_TEMPLATE
            .replace('{{date}}', date)
            .replace('{{newsContent}}', newsContent);

        const mailOptions = {
            from: `"Signalist Reports" <${process.env.NODEMAILER_EMAIL}>`,
            to: email,
            subject: `📈 Intelligence Update: Market News Summary - [${date}]`,
            text: `SIGNALIST NOTIFICATION: Today's intelligence report summary is ready for [${date}]`,
            html: htmlTemplate,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log("NODEMAILER: News summary email sent successfully:", info.messageId);
    } catch (e) {
        console.error("NODEMAILER: Failed to send news summary email:", e);
        throw e;
    }
};
