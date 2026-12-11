'use client';

interface VideoPlayerProps {
  url: string;
  titulo: string;
}

function getEmbedUrl(rawUrl: string): { type: 'iframe' | 'video' | 'external'; src: string } {
  const url = rawUrl.trim();

  // YouTube (watch?v=, youtu.be/, shorts/, embed/)
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch?.[1]) {
    return {
      type: 'iframe',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch?.[1]) {
    return {
      type: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  // Video directo (.mp4, .webm, .ogg, .mov)
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url)) {
    return { type: 'video', src: url };
  }

  // Otros medios (Instagram, TikTok, Drive, etc.)
  return { type: 'external', src: url };
}

export default function VideoPlayer({ url, titulo }: VideoPlayerProps) {
  const media = getEmbedUrl(url);

  if (media.type === 'iframe') {
    return (
      <div className="w-full aspect-video bg-black">
        <iframe
          src={media.src}
          title={titulo}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full border-0 block"
        />
      </div>
    );
  }

  if (media.type === 'video') {
    return (
      <video
        src={media.src}
        controls
        autoPlay
        playsInline
        className="w-full max-h-[78vh] bg-black block"
      >
        Tu navegador no soporta la reproducción de video.
      </video>
    );
  }

  return (
    <div className="w-full py-[70px] px-[24px] bg-black text-center text-white flex flex-col items-center justify-center gap-[16px]">
      <p className="text-[14px] text-white/80 max-w-[440px] m-0">
        Este medio externo no permite reproducción incrustada directa. Puedes verlo en su plataforma original:
      </p>
      <a
        href={media.src}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-[8px] rounded-[7px] px-[22px] py-[13px] font-black text-[12px] uppercase bg-red text-white hover:bg-red-hover transition-colors"
      >
        ABRIR VIDEO EN NUEVA PESTAÑA ↗
      </a>
    </div>
  );
}