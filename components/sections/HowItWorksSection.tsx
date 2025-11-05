"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HowItWorksSection() {
  const workflow = [
    {
      title: "Report an Issue",
      description:
        "Villagers can easily report any problem in their village, such as potholes, broken streetlights, water leakage, or sanitation issues. " +
        "They just need to open the portal, fill a simple form, add the problem description, location, and attach a photo if possible. " +
        "This ensures that all issues are documented accurately and submitted to authorities quickly.",
      icon: "📝",
    },
    {
      title: "Data Stored Securely",
      description:
        "Once a report is submitted, it is validated for completeness and stored securely in the backend database. " +
        "This prevents data loss, allows authorized personnel to review it, and maintains a history of all reported issues for future reference.",
      icon: "💾",
    },
    {
      title: "Admin Review",
      description:
        "Local authorities or admins receive the reports and review them carefully. " +
        "They prioritize issues based on urgency and assign them to the responsible teams for resolution. " +
        "This step ensures that important problems are addressed first and no report is overlooked.",
      icon: "👩‍💼",
    },
    {
      title: "Real-Time Updates",
      description:
        "After submission, villagers can track the status of their reports on the dashboard. " +
        "The workflow includes stages like Reported → In Progress → Resolved. " +
        "This transparency helps villagers know that their concerns are being addressed and prevents repeated complaints.",
      icon: "📊",
    },
    {
      title: "Notifications",
      description:
        "Users receive notifications whenever the status of their report changes. " +
        "For example, when a report is acknowledged, work has started, or the issue is resolved. " +
        "This keeps villagers informed and improves trust between the community and local authorities.",
      icon: "🔔",
    },
    {
      title: "Analytics & Insights",
      description:
        "All reported issues are analyzed to identify trends, such as areas with repeated problems or recurring types of issues. " +
        "Authorities can use these insights to plan maintenance, allocate resources efficiently, and prevent future problems.",
      icon: "📈",
    },
  ];

  return (
    <div className="space-y-16 py-16 px-4 md:px-12">
      {/* Header */}
      <section className="text-center bg-black text-white py-12 rounded-xl shadow-md">
        <h1 className="text-4xl font-bold mb-4">How It Works</h1>
        <p className="text-lg max-w-3xl mx-auto">
          Gram Problem Reporter guides villagers and authorities through a simple, transparent workflow. Follow the steps below to understand how your reports are processed from start to finish.
        </p>
      </section>

      {/* Timeline / Flow */}
      <section className="relative max-w-4xl mx-auto">
        {/* Vertical line for timeline */}
       {/* Vertical line for timeline */}
<div className="hidden md:block absolute left-1/2 top-0 h-full w-1 bg-black transform -translate-x-1/2"></div>

{workflow.map((step, index) => (
  <motion.div
    key={index}
    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.2 }}
    className={`flex flex-col md:flex-row items-center mb-12 w-full relative ${
      index % 2 === 0 ? "md:justify-start" : "md:justify-end"
    }`}
  >
    {/* Connector dot */}
    <div className="absolute md:left-1/2 md:top-0 transform md:-translate-x-1/2 md:translate-y-2">
      <div className="w-4 h-4 rounded-full bg-black"></div>
    </div>

    {/* Card */}
   <Card
  className="w-80 md:w-96 text-center border border-gray-200 p-6 rounded-xl 
             transform transition-all duration-300 hover:shadow-2xl hover:scale-105"
>
  <CardHeader>
    <CardTitle className="flex items-center justify-center gap-3 text-2xl font-semibold">
      <span className="text-3xl">{step.icon}</span>
      {step.title}
    </CardTitle>
  </CardHeader>
  <CardContent>
    <p className="text-muted-foreground whitespace-pre-line text-base">{step.description}</p>
  </CardContent>
</Card>

  </motion.div>
))}

      </section>
    </div>
  );
}
