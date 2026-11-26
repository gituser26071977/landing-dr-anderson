/**
 * Constantes de contato da landing page.
 *
 * Decisão (16/10/2026): o contato oficial do site passa a ser a **Samantha Lima**,
 * em DOIS canais:
 *   - WhatsApp → +55 79 99107-9662
 *   - Telegram → @SamanthaLimabot
 * Todos os CTAs de agendamento apontam para o WhatsApp da Samantha.
 * O telefone do Instituto Vitallis permanece apenas como exibição (sem link).
 */

export const SAMANTHA_WHATSAPP_NUMBER = "5579991079662";
export const SAMANTHA_WHATSAPP_DISPLAY = "+55 79 99107-9662";
export const SAMANTHA_TEXT = "Olá! Gostaria de falar com o consultório.";
export const WHATSAPP_LINK = `https://wa.me/${SAMANTHA_WHATSAPP_NUMBER}?text=${encodeURIComponent(SAMANTHA_TEXT)}`;
export const SAMANTHA_WHATSAPP_LINK = WHATSAPP_LINK;

export const SAMANTHA_TELEGRAM_USERNAME = "SamanthaLimabot";
export const SAMANTHA_TELEGRAM_DISPLAY = "@SamanthaLimabot";
export const TELEGRAM_BOT_USERNAME = SAMANTHA_TELEGRAM_USERNAME;
export const TELEGRAM_TEXT = "Olá! Gostaria de falar com o consultório.";
export const TELEGRAM_LINK = `https://t.me/${TELEGRAM_BOT_USERNAME}?text=${encodeURIComponent(TELEGRAM_TEXT)}`;
export const TELEGRAM_DISPLAY = SAMANTHA_TELEGRAM_DISPLAY;

// Telefone do Instituto Vitallis — exibição apenas (sem link).
export const VITALLIS_DISPLAY_PHONE = "+55 79 98122-9449";

// CTAs "Agendar" das páginas → WhatsApp da Samantha.
export const VITALLIS_WHATSAPP_LINK = WHATSAPP_LINK;

// --- LEGADO (referência) ---
export const WHATSAPP_NUMBER = SAMANTHA_WHATSAPP_NUMBER;
export const VITALLIS_WHATSAPP_NUMBER = "5579981229449";
export const VITALLIS_TEXT = "Olá! Gostaria de agendar uma consulta.";
export const DISPLAY_PHONE = VITALLIS_DISPLAY_PHONE;

export const SITE_URL = "https://dranderson.aracannabis.com.br";
