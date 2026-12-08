// components/HighlightedText.tsx
// Shows text from the content/ files, turning *starred words* into accent-coloured
// text. Example: 'From first *certification*' → "From first" + "certification" in orange.

export default function HighlightedText({
  text,
  highlightClassName = 'text-accent',
}: {
  text: string
  highlightClassName?: string
}) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean)

  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') ? (
          <span key={i} className={highlightClassName}>
            {part.slice(1, -1)}
          </span>
        ) : (
          part
        ),
      )}
    </>
  )
}
