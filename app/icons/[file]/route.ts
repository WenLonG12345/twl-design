import { icons, iconSvg } from '@/icons'

// One standalone file per icon (/icons/durian.svg), so image search can index it and downloads get a real URL.
export const generateStaticParams = () => icons.map((i) => ({ file: `${i.slug}.svg` }))

export async function GET(_req: Request, { params }: RouteContext<'/icons/[file]'>) {
  const { file } = await params
  const icon = icons.find((i) => `${i.slug}.svg` === file)
  if (!icon) return new Response('Not found', { status: 404 })
  return new Response(iconSvg(icon), { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } })
}
