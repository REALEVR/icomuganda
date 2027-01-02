/** Digits for tel: and wa.me links. Uganda's toll-free 0800 numbers only work as written. */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const whatsappHref = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;
