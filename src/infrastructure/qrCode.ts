import QRCode from 'qrcode';

/**
 * Gera um Data URL (base64) de QR Code nítido a partir de uma URL ou texto.
 */
export async function generateQrCodeDataUrl(text: string): Promise<string> {
  try {
    return await QRCode.toDataURL(text, {
      margin: 1,
      width: 256,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
      errorCorrectionLevel: 'M',
    });
  } catch (err) {
    console.error('Erro ao gerar QR Code:', err);
    return '';
  }
}
