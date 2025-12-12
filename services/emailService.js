// services/emailService.js
import nodemailer from "nodemailer";

const { UKRNET_USER, UKRNET_PASS, BASE_URL } = process.env;

const transporter = nodemailer.createTransport({
  host: "smtp.ukr.net",
  port: 465,
  secure: true,
  auth: {
    user: UKRNET_USER,
    pass: UKRNET_PASS,
  },
});

export const sendVerificationEmail = async (email, token) => {
  const verifyLink = `${BASE_URL}/api/auth/verify/${token}`;

  const mailOptions = {
    from: UKRNET_USER,
    to: email,
    subject: "Email verification",
    html: `
      <p>Welcome to our service!</p>
      <p>Please click the link below to verify your email:</p>
      <p><a href="${verifyLink}">${verifyLink}</a></p>
    `,
  };

  await transporter.sendMail(mailOptions);
};
