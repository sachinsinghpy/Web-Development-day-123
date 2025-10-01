# Web-Development-day-123
link , script , image
<Link> is a React component that extends the HTML <a> element to provide prefetching and client-side navigation between routes. It is the primary way to navigate between routes in Next.js.
import Link from 'next/link'
export default function Home() {
  return <Link href="/dashboard">Dashboard</Link>
}
Documentation : https://nextjs.org/docs/pages/api-reference/components/link
Script
This API reference will help you understand how to use props available for the Script Component. For features and usage, please see the Optimizing Scripts page.
import Script from 'next/script'
Image
The Next.js Image component extends the HTML <img> element for automatic image optimization.
import Image from 'next/image'
export default function Page() {
  return (
    <Image
      src="/profile.png"
      width={500}
      height={500}
      alt="Picture of the author"
    />
  )
}
export default function Dashboard() {
  return (
    <>
      <Script src="https://example.com/script.js" />
    </>
  )
}
