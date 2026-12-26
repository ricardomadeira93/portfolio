import { CaseStudiesPage, caseStudiesMetadata } from "@/lib/pages"

export const metadata = caseStudiesMetadata("en")

export default function Page() {
  return <CaseStudiesPage language="en" />
}
