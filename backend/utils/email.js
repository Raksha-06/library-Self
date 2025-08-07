const nodemailer = require("nodemailer");
const sendEmail = async (contents) => {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    auth: {
      user: process.env.EMAIL_USERNAME,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
  //2) define the email options
  const mailOptions = {
    from: "libraryself,admin@gmail.com",
    to: contents.email,
    subject: contents.subject,
    text: contents.message,
    //html:
  };
  //3)actulaaly send email
  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;
