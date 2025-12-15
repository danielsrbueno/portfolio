const receiverBody = (name: string, date: string, email: string, message: string) => `
  <!DOCTYPE html>
  <html lang="pt-BR">
    <head>
      <meta charset="UTF-8" />
      <title>Novo contato</title>
    </head>
    <body style="margin:0; padding:0; background-color:#f4f4f4; font-family: Arial, Helvetica, sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td align="center" style="padding: 20px;">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:6px; padding:20px;">
              
              <tr>
                <td style="font-size:18px; font-weight:bold; padding-bottom:10px;">
                  📩 Novo contato recebido
                </td>
              </tr>

              <tr>
                <td style="font-size:14px; color:#555; padding-bottom:20px;">
                  Data: <strong>${date}</strong>
                </td>
              </tr>

              <tr>
                <td style="font-size:14px; padding-bottom:8px;">
                  <strong>Nome:</strong> ${name}
                </td>
              </tr>

              <tr>
                <td style="font-size:14px; padding-bottom:8px;">
                  <strong>Email:</strong> ${email}
                </td>
              </tr>

              <tr>
                <td style="font-size:14px; padding-top:15px; padding-bottom:5px;">
                  <strong>Mensagem:</strong>
                </td>
              </tr>

              <tr>
                <td style="font-size:14px; color:#333; background:#f9f9f9; padding:12px; border-radius:4px;">
                  ${message.replace(/\n/g, "<br/>")}
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
`;

const senderBody = (name: string, message: string) => `
  <!DOCTYPE html>
  <html lang="pt-BR">
    <head>
      <meta charset="UTF-8" />
      <title>Obrigado pelo contato</title>
    </head>
    <body style="margin:0; padding:0; background-color:#f2f4f7; font-family: Arial, Helvetica, sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td align="center" style="padding: 30px 15px;">
            <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:10px; overflow:hidden;">
              
              <!-- Header -->
              <tr>
                <td style="background: linear-gradient(135deg, #4f46e5, #6366f1); padding:25px; text-align:center; color:#ffffff;">
                  <h1 style="margin:0; font-size:24px;">Obrigado pelo contato! 🙌</h1>
                </td>
              </tr>

              <!-- Content -->
              <tr>
                <td style="padding: 25px; font-size:15px; color:#333333;">
                  <p style="margin-top:0;">
                    Olá, <strong>${name}</strong>!
                  </p>

                  <p>
                    Recebi sua mensagem e agradeço por entrar em contato comigo.
                    Em breve, irei analisar e retornar pelo e-mail informado.
                  </p>

                  <p>
                    <strong>Sua mensagem:</strong>
                  </p>

                  <div style="background:#f9fafb; border-left:4px solid #4f46e5; padding:15px; border-radius:6px; color:#555;">
                    ${message.replace(/\n/g, "<br/>")}
                  </div>

                  <p style="margin-top:20px;">
                    Caso tenha enviado algo por engano ou queira complementar a mensagem,
                    é só responder este e-mail ou entrar em contato: contato@danbueno.com.
                  </p>

                  <p style="margin-bottom:0;">
                    Atenciosamente,<br />
                    <strong>Daniel Bueno.</strong>
                  </p>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background:#f9fafb; padding:15px; text-align:center; font-size:12px; color:#777;">
                  Este é um e-mail automático.
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
`;

export { receiverBody, senderBody };