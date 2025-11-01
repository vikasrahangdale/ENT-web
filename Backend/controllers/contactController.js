const fs = require("fs");
const { transporter } = require("../config/mailer");

const sendContactEmail = async (req, res) => {
  try {
    const { name, email, contact, company, message } = req.body;
    const file = req.file;

    const mailOptions = {
      from: `${process?.env?.EMAIL_ADDRESS}`,
      to: process.env.TO_EMAIL,
      subject: `📩 New Contact Form Submission from ${name}`,
      text: `
Name: ${name}
Email: ${email}
Contact: ${contact}
Company: ${company}
Message: ${message}
      `,
      attachments: file ? [{ filename: file.originalname, path: file.path }] : [],
    };

   const fasta= await transporter.sendMail(mailOptions);
   console.log(fasta,'psps')

    if (file) fs.unlinkSync(file.path);

    console.log(`✅ Email sent successfully from ${email}`);
    res.status(200).json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("❌ Error sending email:", error);
    res.status(500).json({ success: false, message: "Failed to send email." });
  }
};

module.exports = { sendContactEmail };
