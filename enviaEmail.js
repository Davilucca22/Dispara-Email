import nodemailer from 'nodemailer'
import { config } from 'dotenv'

config()

const transport = nodemailer.createTransport({
    host: 'email-smtp.sa-east-1.amazonaws.com',
    port: 587,
    secure: false,
    auth: {
        user: process.env.USER,
        pass: process.env.PASSWORD
    }
})

await transport.sendMail({
    from: 'davilucasdevv@gmail.com',
    to: 'davilucarios47@gmail.com',
    subject: 'teste EMAIL',
    html:  `
    <h1>Bem-vindo 🚀</h1>
    <p>Seu cadastro foi realizado com sucesso.</p>
    <button style="padding:10px;background:#000;color:#fff;border:none;">
      Acessar
    </button>
  `
})
