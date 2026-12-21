/**
 * table-qr-image.ts - turn a table token into a printable QR image (data URL).
 * The secure session token is created by the BACKEND; the frontend only draws the QR.
 */
import QRCode from "qrcode";

export function tableQrUrl(tenant: string, token: string, rootDomain = "foodfusion.in"): string {
  return `https://${tenant}.${rootDomain}/t/${token}`;
}

export async function tableQrDataUrl(tenant: string, token: string): Promise<string> {
  return QRCode.toDataURL(tableQrUrl(tenant, token), { width: 512, margin: 2, errorCorrectionLevel: "M" });
}
