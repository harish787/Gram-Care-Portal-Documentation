"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function OverviewSection() {
  const features = [
    {
      title: "Report Issues",
      description:
        "Quickly report any problems in your village, from roads and electricity to water supply and sanitation.",
      icon: "📝",
    },
    {
      title: "Track Progress",
      description:
        "Monitor the status of reported issues and stay updated on their resolution.",
      icon: "📊",
    },
    {
      title: "Community Collaboration",
      description:
        "Discuss problems with other villagers and suggest solutions collectively.",
      icon: "🤝",
    },
    {
      title: "Upload Evidence",
      description:
        "Attach images or documents to provide clear evidence of the reported problem.",
      icon: "📷",
    },
    {
      title: "Notifications",
      description:
        "Receive alerts when an issue you reported is updated or resolved.",
      icon: "🔔",
    },
    {
      title: "Data Insights",
      description:
        "View analytics on reported issues to understand trends and prioritize action.",
      icon: "📈",
    },
  ];

  return (
    <div className="space-y-16">
      {/* Top Section */}
     {/* Top Section */}
<section className="text-center bg-black text-white py-16 rounded-xl shadow-md">
  <h1 className="text-4xl font-bold mb-4">Gram Care Portal Documentation</h1>
</section>


      {/* About Website Section */}
      <section className="text-center max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-4">About Website</h2>
        <p className="text-lg text-gray-700">
          Many people in villages do not have direct access to authorities. Because of this, when problems occur—such as potholes, broken street lights, or other local issues—they often have to endure them for a long time without any way to get them fixed.  
          <br /><br />
          This website provides a simple platform for villagers to report any problems they encounter. Users can take a picture of the issue, describe it in detail, and submit it. The authorities then receive the report, verify the problem, and take the necessary actions to resolve it as quickly as possible.  
          <br /><br />
          Once the issue is addressed, updates are reflected on the website, so villagers can see the status of their reports. This ensures problems are handled efficiently, improves communication between residents and authorities, and helps make villages safer and better maintained.
        </p>
      </section>

      {/* Features Section */}
      <section className="text-center">
        <h2 className="text-3xl font-semibold mb-6">Features</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow border border-gray-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl font-semibold">
                    <span className="text-2xl">{feature.icon}</span>
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How To Use Section */}
      <section className="text-center space-y-8">
        <h2 className="text-3xl font-semibold">How to Use</h2>
        <motion.p
          className="text-muted-foreground max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Reporting issues is simple! Follow the steps below to help improve your village.
        </motion.p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Image
              src="/images/report-step1.png"
              alt="Report Step 1"
              width={350}
              height={200}
              className="rounded-lg shadow-md border"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Image
              src="/images/dashboard-preview.png"
              alt="Dashboard Preview"
              width={350}
              height={200}
              className="rounded-lg shadow-md border"
            />
          </motion.div>
        </div>

        {/* Step-by-Step Points */}
        <ol className="list-decimal list-inside text-left text-gray-700 max-w-3xl mx-auto mt-8 space-y-4">
          {[
            "Open the Website: Visit the Gram Care Portal on your device (mobile, tablet, or computer).",
            "Report a Problem: Click the 'Report Issue' button. Take a photo of the problem (e.g., pothole, broken street light, water leakage) and provide a brief description.",
            "Provide Location Details: Add the exact location of the issue so authorities can easily find it. Use landmarks or GPS if available.",
            "Attach Evidence (Optional): Upload additional images or documents if needed to clearly show the problem.",
            "Submit the Report: Review your information and click Submit. Your report is now sent to local authorities for verification.",
            "Track Your Report: Check the dashboard to see the status of your report: Reported → In Progress → Resolved.",
            "Receive Notifications: Get alerts when the status of your report changes or when it’s resolved.",
            "Provide Feedback (Optional): After resolution, leave feedback or comments to help authorities improve services.",
          ].map((point, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {point}
            </motion.li>
          ))}
        </ol>
      </section>
    </div>
  );
}
