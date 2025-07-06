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

export default function EmailForm() {
  const { register, handleSubmit, formState: { errors }, watch } = useForm<EmailFormSchema>({
    resolver: zodResolver(emailFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const messageLength = watch("message")?.length || 0;

  const onSubmit = (data: EmailFormSchema) => {
    console.log("Form submitted successfully:", data);
    toast.success("Mensagem enviada com sucesso!");
    
    const form = document.querySelector("form");
    if (form) form.reset();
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
        <Send /> Enviar mensagem
      </Button>
    </form>
  );
}