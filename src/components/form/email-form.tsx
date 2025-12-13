"use client";

import { Label } from "@radix-ui/react-label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Send } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { emailFormSchema, EmailFormSchema } from "../../validations/emailForm.schema";
import { toast } from "sonner";
import { useState } from "react";
import { sendMail } from "@/lib/send-mail-config";

export default function EmailForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, watch } = useForm<EmailFormSchema>({
    resolver: zodResolver(emailFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const messageLength = watch("message")?.length || 0;

  const onSubmit = async (data: EmailFormSchema) => {
    setIsLoading(true);
    
    const mailHtml = `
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
                      Data: <strong>${new Date().toLocaleString("pt-BR")}</strong>
                    </td>
                  </tr>

                  <tr>
                    <td style="font-size:14px; padding-bottom:8px;">
                      <strong>Nome:</strong> ${data.name}
                    </td>
                  </tr>

                  <tr>
                    <td style="font-size:14px; padding-bottom:8px;">
                      <strong>Email:</strong> ${data.email}
                    </td>
                  </tr>

                  <tr>
                    <td style="font-size:14px; padding-top:15px; padding-bottom:5px;">
                      <strong>Mensagem:</strong>
                    </td>
                  </tr>

                  <tr>
                    <td style="font-size:14px; color:#333; background:#f9f9f9; padding:12px; border-radius:4px;">
                      ${data.message.replace(/\n/g, "<br/>")}
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `
    const mailHtmlSender = `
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
                      Olá, <strong>${data.name}</strong>!
                    </p>

                    <p>
                      Recebi sua mensagem e agradeço por entrar em contato comigo.
                      Em breve, irei analisar e retornar pelo e-mail informado.
                    </p>

                    <p>
                      <strong>Sua mensagem:</strong>
                    </p>

                    <div style="background:#f9fafb; border-left:4px solid #4f46e5; padding:15px; border-radius:6px; color:#555;">
                      ${data.message.replace(/\n/g, "<br/>")}
                    </div>

                    <p style="margin-top:20px;">
                      Caso tenha enviado algo por engano ou queira complementar a mensagem,
                      é só responder este e-mail.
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
`
    const response = await sendMail({
      email: data.email,
      subject: "Contato pelo portfólio - " + data.name,
      htmlReceiver: mailHtml,
      htmlSender: mailHtmlSender
    });
    if (response?.messageId) {
      toast.success("Mensagem enviada com sucesso!");
    } else {
      toast.error("Erro ao enviar a mensagem. Tente novamente mais tarde.");
    }

    setIsLoading(false);
    const formElement = document.querySelector("form");
    if (formElement) formElement.reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col gap-4 px-10 rounded-lg shadow-md pb-6 font-mono">
      <div className="w-full flex gap-4">
        <div className="w-full">
          <Label className="font-semibold" htmlFor="name">
            Nome
          </Label>
          <Input
            placeholder="Seu nome"
            id="name"
            {...register("name")}
          />
          <span className="text-sm text-red-400/80 absolute select-none">{errors.name?.message}</span>
        </div>
        <div className="w-full">
          <Label className="font-semibold" htmlFor="email">
            Email
          </Label>
          <Input 
            placeholder="exemplo@email.com" 
            id="email"
            {...register("email")}
          />
          <span className="text-sm text-red-400/80 absolute select-none">{errors.email?.message}</span>
        </div>
      </div>
      <div className="w-full">
        <span className="flex justify-between">
          <Label className="font-semibold" htmlFor="message">Mensagem</Label>
          <p className="text-muted-foreground text-sm">{messageLength}/1000</p>
        </span>
        <Textarea 
          className="resize-none h-32"
          placeholder="Digite sua mensagem aqui" 
          id="message"
          {...register("message")}
        />
        <span className="text-sm text-red-400/80 absolute select-none">{errors.message?.message}</span>
      </div>
      <Button 
        className="cursor-pointer mt-3" 
        disabled={Object.keys(errors).length > 0 ? true : false}
      >
        <Send /> {isLoading ? "Enviando..." : "Enviar mensagem"}
      </Button>
    </form>
  );
}