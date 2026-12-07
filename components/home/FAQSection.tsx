import React from "react";
import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { CASHLESS_ANSWER } from "@/components/data/keyFacts";
import Link from "next/link";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  /** Small uppercase label above the heading. */
  eyebrow?: string;
  heading?: string;
  description?: string;
  /** Landing pages pass their own question set; defaults to the site-wide FAQs. */
  faqs?: FAQItem[];
}

const FAQSection = ({
  eyebrow = "FREQUENTLY ASKED QUESTIONS",
  heading = "Common Questions",
  description = "Find answers to the most common questions about our services and medical care.",
  faqs: faqsProp,
}: FAQSectionProps) => {
  const defaultFaqs: FAQItem[] = [
    { question: "Do you help with cashless mediclaim?", answer: CASHLESS_ANSWER },
    {
      question: "How soon will you call me back?",
      answer: "Within 2 hours. We make calls until 8 pm.",
    },
    { question: "Is the first call with a doctor?", answer: "Yes." },
    { question: "Can I ask for a male doctor?", answer: "Yes." },
    { question: "Do you arrange pick and drop?", answer: "Yes." },
    { question: "Is a private room extra?", answer: "Yes." },
  ];

  const faqs = faqsProp ?? defaultFaqs;

  return (
    <div className="w-full py-12 mb-6 ">
      <div className="container mx-auto px-4 md:px-10">
        <div className="text-center mb-10">
          <p className="text-sm font-medium text-clinic-dark mb-2">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-onest">{heading}</h2>
          <p className="text-gray-500 mt-2 max-w-lg mx-auto">{description}</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
          <div className="lg:w-2/3 px-3">
            <Accordion
              collapsible
              className="w-full"
              defaultValue="item-0"
              type="single"
            >
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  className="border-b border-gray-200"
                  value={`item-${index}`}
                >
                  <AccordionTrigger className="text-left font-medium hover:text-clinic-dark transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="lg:w-1/3 mx-auto">
            <Card className="p-6 bg-gradient-to-br from-clinic-primary to-clinic-dark text-white">
              <div className="flex items-center mb-4">
                <HelpCircle className="mr-2" size={24} />
                <h3 className="text-xl font-semibold">Need Help?</h3>
              </div>
              <p className="text-white/90 mb-6">
                If you can&apos;t find the answer to your question, please
                don&apos;t hesitate to contact our customer support team.
              </p>

              <div className="space-y-4">
                <h4 className="text-lg font-medium">Talk to our doctor</h4>
                <a
                  className="block font-semibold underline"
                  href={`tel:${siteConfig.contact.phone.primary}`}
                >
                  +91 96655 51711 (until 8 pm)
                </a>
                <p className="text-sm text-white/80">
                  In a medical emergency, go to the nearest hospital or call
                  108.
                </p>

                <div className="pt-4 mt-4 border-t border-white/20">
                  <h4 className="text-lg font-medium mb-2">Email Support</h4>
                  <Link
                    className="text-white underline hover:no-underline"
                    href={`mailto:${siteConfig.contact.email.primary}`}
                  >
                    {siteConfig.contact.email.primary}
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;
