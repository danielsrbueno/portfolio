"use server";
import nodemailer from "nodemailer";

const SMTP_SERVER_HOST = process.env.SMTP_SERVER_HOST;
const SMTP_SERVER_USERNAME = process.env.SMTP_SERVER_USERNAME;
const SMTP_SERVER_PASSWORD = process.env.SMTP_SERVER_PASSWORD;
const SITE_MAIL_RECIEVER = process.env.SITE_MAIL_RECIEVER;
const SITE_MAIL_SENDER = process.env.SITE_MAIL_SENDER;

const transporter = nodemailer.createTransport({
  service: "zoho",
  host: SMTP_SERVER_HOST,
  port: 465,
  secure: true,
  auth: {
    user: SMTP_SERVER_USERNAME,
    pass: SMTP_SERVER_PASSWORD,
  },
});

export async function sendMail({
  email,
  sendTo,
  subject,
  htmlReceiver,
  htmlSender,
}: {
  email: string;
  sendTo?: string;
  subject: string;
  htmlReceiver: string;
  htmlSender: string;
}) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const isVerified = await transporter.verify();
  } catch (error) {
    console.error(
      "Something Went Wrong",
      SMTP_SERVER_USERNAME,
      SMTP_SERVER_PASSWORD,
      error,
    );
    return;
  }
  const info = await transporter.sendMail({
    from: `"Site Daniel Bueno" <${SITE_MAIL_SENDER}>`,
    to: sendTo || SITE_MAIL_RECIEVER,
    subject: subject,
    html: htmlReceiver,
  });

  const copyToSender = await transporter.sendMail({
    from: SITE_MAIL_SENDER,
    to: email,
    subject: `Obrigado pelo contato!`,
    html: htmlSender,
  }); 

  console.log("Copy Sent to Sender", copyToSender.messageId);
  console.log("Message Sent", info.messageId);
  console.log("Mail sent to", SITE_MAIL_RECIEVER);
  return info;
}
