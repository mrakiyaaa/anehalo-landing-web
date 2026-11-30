import { product } from "@/config/product";
import { ButtonLink } from "./ButtonLink";

export function DownloadLink({ compact = false }: { compact?: boolean }) {
  return (
    <ButtonLink href={product.downloadUrl} variant="primary" compact={compact}>
      {compact ? "Download" : "Download for Windows"}
    </ButtonLink>
  );
}
