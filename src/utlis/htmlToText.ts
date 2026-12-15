export function htmlToText( html: string): string{
    return html
    .replaceAll('&lt;' , '<')
    .replaceAll('&gt;' , '>')
    .replaceAll('&quot;' , '"')
    .replaceAll('&#39;' , "'")
    .replaceAll('&nbsp;' , " ")
    .replaceAll('&amp;' , "&")
    .replace(/<(br|\/p|\/li|\/h[1-6]\s*\/?)>/gi , "\n")
    .replace(/<[^>]*>/g , " ")
    .replace(/<[ \t]+/g , " ")
    .replace(/\n\s*\n+/g , "\n")
    .trim();
}