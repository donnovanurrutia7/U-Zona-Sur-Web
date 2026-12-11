'use client';

import { GlobalConfig } from '@/types/strapi';

interface WhatsAppFloatProps {
  config?: Partial<GlobalConfig>;
}

export default function WhatsAppFloat({ config }: WhatsAppFloatProps) {
  const waNumber = (config?.telefonoWhatsApp || '56994320808').replace(/\D/g, '');
  const waText = encodeURIComponent(
    config?.mensajeWhatsApp ||
      'Hola, quiero información sobre las Escuelas Oficiales Universidad de Chile Zona Sur'
  );

  return (
    <a
      href={`https://wa.me/${waNumber}?text=${waText}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      title="Escríbenos por WhatsApp"
      className="fixed right-[18px] bottom-[18px] min-[651px]:right-[26px] min-[651px]:bottom-[26px] z-50 flex items-center justify-center w-[56px] h-[56px] rounded-full bg-[#25D366] text-white shadow-[0_8px_25px_rgba(37,211,102,0.4)] hover:bg-[#1ebe5d] hover:scale-105 transition-all duration-200"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        fill="currentColor"
        className="w-[28px] h-[28px]"
        aria-hidden="true"
      >
        <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.1 28.8l6.584-1.726a12.74 12.74 0 0 0 6.32 1.676h.006c7.058 0 12.796-5.74 12.796-12.8 0-3.42-1.332-6.634-3.75-9.052A12.712 12.712 0 0 0 16.004 3.2zm0 23.388h-.004a10.58 10.58 0 0 1-5.394-1.478l-.386-.23-3.908 1.024 1.044-3.81-.252-.4a10.566 10.566 0 0 1-1.622-5.644c0-5.844 4.756-10.6 10.604-10.6 2.832 0 5.494 1.104 7.496 3.106a10.532 10.532 0 0 1 3.102 7.498c0 5.846-4.756 10.534-10.68 10.534zm5.814-7.934c-.318-.16-1.884-.93-2.176-1.036-.292-.106-.504-.16-.716.16-.212.318-.822 1.036-1.008 1.248-.186.212-.372.238-.69.08-.318-.16-1.344-.496-2.56-1.58-.946-.844-1.586-1.886-1.772-2.204-.186-.318-.02-.49.14-.648.144-.142.318-.372.478-.558.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.726-.982-2.364-.258-.62-.52-.536-.716-.546l-.61-.01c-.212 0-.558.08-.85.398-.292.318-1.114 1.088-1.114 2.654 0 1.566 1.14 3.078 1.3 3.29.16.212 2.244 3.426 5.436 4.804.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.884-.77 2.15-1.514.266-.744.266-1.382.186-1.514-.08-.132-.292-.212-.61-.372z" />
      </svg>
    </a>
  );
}