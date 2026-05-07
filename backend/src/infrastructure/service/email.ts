import nodemailer from "nodemailer";

export class EmailService {
  private transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: "resolvaangola@gmail.com",
      pass: "ybnz ovoj mwwq trzn",
    },
  });

  async sendEmail(to: string, subject: string, html: string) {
    await this.transporter.sendMail({
      from: '"Voyage Viagens" <armandoinaciofelizardo@gmail.com>',
      to,
      subject,
      html, 
    });
  }
}