import { CreativeRoute, creativeMetadata } from "@/lib/creative-page"

export const metadata = creativeMetadata("en")

export default function Page() {
  return <CreativeRoute language="en" />
}
