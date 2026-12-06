/** One <script type="application/ld+json"> per object; `<` is escaped so text can't close the tag. */
export default function JsonLd({ data }: { data: object[] }) {
  return data.map((d, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, '\\u003c') }} />
  ))
}
