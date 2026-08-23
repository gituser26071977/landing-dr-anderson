/**
 * Constantes de contato da landing page.
 *
 * Decisão (jul/2026): o agendamento de consultas passou a ser centralizado
 * pelo **Instituto Vitallis** (WhatsApp Business). O Dr. Anderson mantém o
 * Telegram (@Lia_Agentbot) como canal oficial para acolhimento e dúvidas
 * clínicas, e o WhatsApp pessoal continua disponível como fallback.
 *
 *   Agendamento    → Instituto Vitallis (WhatsApp Business)
 *   Dúvidas        → @Lia_Agentbot (Telegram)
 *   Contato direto → Dr. Anderson (WhatsApp legado)
 */

export const VITALLIS_WHATSAPP_NUMBER = "5579981229449";
export const VITALLIS_DISPLAY_PHONE = "+55 79 98122-9449";
export const VITALLIS_TEXT = "Olá! Gostaria de agendar uma consulta.";
export const VITALLIS_WHATSAPP_LINK = `https://wa.me/${VITALLIS_WHATSAPP_NUMBER}?text=${encodeURIComponent(VITALLIS_TEXT)}`;

export const TELEGRAM_BOT_USERNAME = "Lia_Agentbot";
export const TELEGRAM_TEXT = "Olá! Gostaria de tirar uma dúvida.";
export const TELEGRAM_LINK = `https://t.me/${TELEGRAM_BOT_USERNAME}?text=${encodeURIComponent(TELEGRAM_TEXT)}`;
export const TELEGRAM_DISPLAY = "@Lia_Agentbot";

// --- LEGADO: WhatsApp direto do Dr. Anderson (manter como fallback) -----
export const WHATSAPP_NUMBER = "5579991079662";
export const WHATSAPP_TEXT = "Olá! Gostaria de falar com o Dr. Anderson.";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`;
export const DISPLAY_PHONE = "+55 79 99107-9662";

export const SITE_URL = "https://dranderson.aracannabis.com.br";