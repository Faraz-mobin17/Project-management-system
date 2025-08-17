import Mailgen from "mailgen";
import { env } from "../config/env.js";
import nodemailer from "nodemailer";

const sendEmail = async (options) => {
  try {
    const mailGenerator = new Mailgen({
      theme: "default",
      product: {
        name: "Task Manager",
        link: "http://taskmanagerlink.com/",
      },
    });

    const emailText = mailGenerator.generatePlaintext(options.mailgenContent);
    const emailHTML = mailGenerator.generate(options.mailgenContent);

    // Create a transporter for SMTP
    const transporter = nodemailer.createTransport({
      host: env.MAIL_TRAP_SMTP_HOST,
      port: env.MAIL_TRAP_SMTP_PORT,
      secure: false, // upgrade later with STARTTLS
      auth: {
        user: env.MAIL_TRAP_SMTP_USER,
        pass: env.MAIL_TRAP_SMTP_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: "mail.taskmanager@example.com", // sender address
      to: options.email, // list of receivers
      subject: options.subject, // Subject line
      text: emailText, // plain text body
      html: emailHTML, // html body
    });

    console.log("Message sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error("Error while sending mail", error);
    throw error;
  }
};

const emailVerificationMailgenContent = (username, verificationURL) => {
  return {
    body: {
      name: username,
      intro: "welcome to our app we are excited to have you on board",
      action: {
        instructions:
          "To verify your email please click on the following button",
        button: {
          color: "#22bc66",
          text: "Verify Your Email",
          link: verificationURL,
        },
      },
      outro:
        "Need help, or have questions? just reply to this email, we'd love to help",
    },
  };
};

const forgotPasswordMailgenContent = (username, passwordResetURL) => {
  return {
    body: {
      name: username,
      intro: "wegot a request to reset the password of your account ",
      action: {
        instructions:
          "To reset your password click on the following button or link.",
        button: {
          color: "#22bc66",
          text: "Reset Your Passowrd",
          link: passwordResetURL,
        },
      },
      outro:
        "Need help, or have questions? just reply to this email, we'd love to help",
    },
  };
};

export {
  forgotPasswordMailgenContent,
  emailVerificationMailgenContent,
  sendEmail,
};
