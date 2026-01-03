
import Noise from "@/components/reactbits/Noise";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-2">
      <div style={{width: '100dvw', height: '100dvh', position: 'absolute', overflow: 'hidden', zIndex: -1}}>
        <Noise
          patternSize={160}
          patternAlpha={25}
        />
      </div>
      <h1 className="text-9xl font-extrabold font-mono opacity-10">404</h1>
      <p className="text-xl font-mono opacity-80 text-center">Esta página está em desenvolvimento</p>
      <Link href="/" className="font-mono opacity-80 hover:opacity-95">
        <Button className="cursor-pointer">Voltar ao início</Button>
      </Link>
    </div>
  );
}