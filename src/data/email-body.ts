const receiverBody = (name: string, date: string, email: string, message: string) => `
  <!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Novo contato</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
</head>
<body style="margin:0; padding:0; background-color:#09090b; font-family:'JetBrains Mono', 'Noto Sans Mono', monospace">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#09090b; padding:32px 0;">
    <tr>
        <td align="center">
            <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color:#18181b; border-radius:12px; overflow:hidden; border:1px solid #27272a;">
                <!-- Header -->
                <tr>
                    <td style="background-color:#09090b; padding:28px 32px; text-align:center; border-bottom:1px solid #27272a;" valign="middle" align="center">
                        <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto;">
                            <tr>
                                <td valign="middle" align="left" style="line-height:1;">
                                    <span style="color:#fafafa; font-size:28px; font-weight:600; line-height:28px; display:inline-block; vertical-align:middle;">📩 Novo contato recebido</span>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <!-- Content -->
                <tr>
                    <td style="padding:36px 32px 24px 32px;">
                        <p style="margin:0 0 24px 0; font-size:14px; color:#a1a1aa; line-height:1.6;">
                            Data: <strong style="color:#fafafa;">${date}</strong>
                        </p>

                        <p style="margin:0 0 8px 0; font-size:14px; color:#d4d4d8; line-height:1.6;">
                            <strong style="color:#fafafa;">Nome:</strong> ${name}
                        </p>

                        <p style="margin:0 0 24px 0; font-size:14px; color:#d4d4d8; line-height:1.6;">
                            <strong style="color:#fafafa;">Email:</strong> <a href="mailto:${email}" style="color:#e11d48; text-decoration:none;">${email}</a>
                        </p>

                        <p style="margin:0 0 8px 0; font-size:14px; color:#a1a1aa; line-height:1.6;">
                            <strong style="color:#fafafa;">Mensagem:</strong>
                        </p>

                        <div style="background-color:#27272a; border-left:4px solid #e11d48; padding:16px 20px; border-radius:6px; font-size:14px; color:#d4d4d8; line-height:1.6;">
                            ${message.replace(/\n/g, "<br/>")}
                        </div>
                    </td>
                </tr>
                <!-- Footer -->
                <tr>
                    <td style="background-color:#09090b; padding:20px 32px; text-align:center; border-top:1px solid #27272a;">
                        <p style="margin:0; font-size:12px; color:#52525b;">
                            Este é um e-mail automático.
                        </p>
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
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Obrigado pelo contato</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
</head>
<body style="margin:0; padding:0; background-color:#09090b; font-family:'JetBrains Mono', 'Noto Sans Mono', monospace">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#09090b; padding:32px 0;">
    <tr>
        <td align="center">
            <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color:#18181b; border-radius:12px; overflow:hidden; border:1px solid #27272a;">
                <!-- Header -->
                <tr>
                    <td style="background-color:#09090b; padding:28px 32px; text-align:center; border-bottom:1px solid #27272a;" valign="middle" align="center">
                        <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto;">
                            <tr>
                                <td valign="middle" align="left" style="line-height:1;">
                                    <span style="color:#fafafa; font-size:28px; font-weight:600; line-height:28px; display:inline-block; vertical-align:middle;">Obrigado pelo contato!</span>
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
                <!-- Content -->
                <tr>
                    <td style="padding:36px 32px 24px 32px;">
                        <p style="margin:0 0 8px 0; font-size:15px; color:#d4d4d8; line-height:1.6;">
                            Olá, <strong style="color:#fafafa;">${name}</strong>!
                        </p>
                        <p style="margin:0 0 24px 0; font-size:15px; color:#a1a1aa; line-height:1.6;">
                            Recebi sua mensagem e agradeço por entrar em contato comigo.
                            Em breve, irei analisar e retornar pelo e-mail informado.
                        </p>
                        <p style="margin:0 0 8px 0; font-size:14px; color:#a1a1aa; line-height:1.6;">
                            <strong style="color:#fafafa;">Sua mensagem:</strong>
                        </p>
                        <div style="background-color:#27272a; border-left:4px solid #e11d48; padding:16px 20px; border-radius:6px; font-size:14px; color:#d4d4d8; line-height:1.6;">
                            ${message.replace(/\n/g, "<br/>")}
                        </div>
                        <p style="margin:24px 0 0 0; font-size:14px; color:#a1a1aa; line-height:1.6;">
                            Caso tenha enviado algo por engano ou queira complementar a mensagem,
                            é só responder este e-mail ou entrar em contato: <a href="mailto:contato@danbueno.com" style="color:#e11d48; text-decoration:none;">contato@danbueno.com</a>.
                        </p>
                        <p style="margin:20px 0 0 0; font-size:14px; color:#d4d4d8; line-height:1.6;">
                            Atenciosamente,<br />
                            <strong style="color:#fafafa;">Daniel Bueno.</strong>
                        </p>
                    </td>
                </tr>
                <!-- Footer -->
                <tr>
                    <td style="background-color:#09090b; padding:20px 32px; text-align:center; border-top:1px solid #27272a;">
                        <p style="margin:0; font-size:12px; color:#52525b;">
                            Este é um e-mail automático.
                        </p>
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