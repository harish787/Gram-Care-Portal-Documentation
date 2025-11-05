"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SetupSection() {
  const steps = [
    {
      title: "1. Clone the repository from GitHub",
      description:
        "First, make sure you have Git installed on your computer. Open your terminal or command prompt, then run:\n\n`git clone https://github.com/harish787/Gram-Care-Portal.git`\n\nThis will download a copy of the project onto your local machine so you can work on it or test it. You will now have a folder named 'Gram-Care-Portal' in your current directory.",
    },
    {
      title: "2. Install dependencies",
      description:
        "Navigate into the project folder by running:\n\n`cd Gram-Care-Portal`\n\nNext, install all the required packages that the project needs by running:\n\n`npm install`\n\nThis command will download and set up everything the project requires, including Next.js, React, and other libraries. Without this step, the project will not run correctly.",
    },
    {
      title: "3. Start the development server",
      description:
        "Once the dependencies are installed, you can start the local development server. Run:\n\n`npm run dev`\n\nThis will compile the project and start a server on your computer. The terminal will show something like `Local: http://localhost:3000`. The server also watches for any changes you make, so you can see updates immediately without restarting.",
    },
    {
      title: "4. Open the app in your browser",
      description:
        "Open your web browser (like Chrome, Firefox, or Edge) and go to:\n\n`http://localhost:3000`\n\nYou should now see the Gram Care Portal running locally. From here, you can explore the features, test reporting issues, and check how the app behaves. Any changes you make in the project files will automatically appear in the browser thanks to the live reload feature.",
    },
  ];

  return (
    <div className="space-y-16 py-16">
      {/* Top Section */}
      <section className="text-center bg-black text-white py-12 rounded-xl shadow-md">
        <h1 className="text-4xl font-bold mb-4">Setup Instructions</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Follow these simple steps to set up the Gram Care Portal locally on your machine and start contributing or testing the project.
        </p>
      </section>

      {/* Steps Cards */}
      <section className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
        {steps.map((step, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow border border-gray-200">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">{step.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground whitespace-pre-line">{step.description}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
