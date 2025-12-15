"use client";

import { Label } from "@radix-ui/react-label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Send } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { emailFormSchema, EmailFormSchema } from "../../validations/email-form.schema";
import { toast } from "sonner";
import { useState } from "react";
import { sendMail } from "@/lib/send-mail-config";
import { receiverBody, senderBody } from "@/data/email-body";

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
    
    const mailHtmlReceiver = receiverBody(
      data.name,
      new Date().toLocaleString("pt-BR"),
      data.email,
      data.message
    );

    const mailHtmlSender = senderBody(data.name, data.message);

    const response = await sendMail({
      email: data.email,
      subject: "Contato pelo portfólio - " + data.name,
      htmlReceiver: mailHtmlReceiver,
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