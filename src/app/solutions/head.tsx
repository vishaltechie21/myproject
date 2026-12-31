import { siteConfig } from "@/lib/site";

export default function Head() {
  return (
    <>
      <title>Industry Solutions for Real Estate, Hospitals, HR and Accounts</title>
      <meta
        name="description"
        content="Explore Vishray industry solutions for real estate CRM, HRMS, hospital management and accounts."
      />
      <link rel="canonical" href={`${siteConfig.url}/solutions`} />
    </>
  );
}
