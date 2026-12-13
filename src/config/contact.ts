// Solo datos públicos. El destinatario se verifica en el proveedor.
export const contact = {
  email: '',
  links: [] as { name: string; url: string }[],
  endpoint: import.meta.env.VITE_CONTACT_ENDPOINT?.trim(),
}
