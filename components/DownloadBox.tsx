import Image from "next/image";
import { Download } from "lucide-react";
import QRCode from "qrcode";
export default async function DownloadBox({ name, url }: { name: string; url?: string }) {
  const qr = url ? await QRCode.toDataURL(url, { width: 400, margin: 2 }) : undefined;
  return (
    <section className="card flex flex-col items-center justify-between gap-8 sm:flex-row sm:p-10">
      <div className="space-y-4 text-center sm:text-left">
        <h2 className="!mb-0">Download {name}</h2>
        {url ? <><p>Tap the button, or scan the code with your phone’s camera.</p><a className="btn primary" href={url}><Download size={18} />Download app</a></>
          : <p>A download link isn’t available yet.</p>}
      </div>
      {qr && <Image src={qr} alt={`QR code to download ${name}`} width={200} height={200} unoptimized className="rounded-xl border border-ink/10" />}
    </section>
  );
}
