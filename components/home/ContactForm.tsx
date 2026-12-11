"use client";
import React from "react";
import {
  MessageSquare,
  Phone,
  MapPin,
  Mail,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";
import AppointmentForm from "@/components/AppointmentForm";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

const ContactInfo = ({
  icon,
  title,
  content,
}: {
  icon: React.ReactNode;
  title: string;
  content: React.ReactNode;
}) => {
  return (
    <div className="flex items-start gap-4 mb-6">
      <div className="h-10 w-10 rounded-full bg-clinic-primary flex items-center justify-center text-white flex-shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="font-medium text-gray-800">{title}</h3>
        <div className="text-gray-600 text-sm">{content}</div>
      </div>
    </div>
  );
};

const ContactForm = () => {
  return (
    <div className="w-full py-12 mb-6 ">
      <div className="container mx-auto px-4 ">
        <div className="text-center mb-10 ">
          <p className="text-sm font-medium text-clinic-dark mb-2">
            CONTACT US
          </p>
          <h2 className="text-3xl font-onest">Get In Touch</h2>
          <p className="text-gray-500 mt-2 max-w-lg mx-auto">
            We&apos;d love to hear from you. Please fill out the form below or
            reach out using the contact information.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 ">
          <div className="lg:col-span-1 ">
            <Card className="p-8 h-full border-2 border-clinic-primary">
              <h3 className="text-xl font-onest mb-6">Contact Information</h3>

              <ContactInfo
                content={
                  <a
                    className="hover:text-clinic-dark transition-colors"
                    href={`tel:${siteConfig.contact.phone.primary}`}
                  >
                    {siteConfig.contact.phone.primary}
                  </a>
                }
                icon={<Phone size={18} />}
                title="Phone Number"
              />

              <ContactInfo
                content={
                  <a
                    className="hover:text-clinic-dark transition-colors"
                    href={`mailto:${siteConfig.contact.email.primary}`}
                  >
                    {siteConfig.contact.email.primary}
                  </a>
                }
                icon={<Mail size={18} />}
                title="Email Address"
              />

              <ContactInfo
                content={
                  <>
                    Address: {siteConfig.contact.address.street},{" "}
                    {siteConfig.contact.address.city},{" "}
                    {siteConfig.contact.address.state} -{" "}
                    {siteConfig.contact.address.pincode},{" "}
                  </>
                }
                icon={<MapPin size={18} />}
                title="Office Location"
              />

              <ContactInfo
                content={
                  <div className="flex mt-1">
                    <Facebook className="mr-2" size={18} />
                    <Twitter className="mr-2" size={18} />
                    <Instagram className="mr-2" size={18} />
                  </div>
                }
                icon={<MessageSquare size={18} />}
                title="Social Media"
              />
            </Card>
          </div>

          <div className="lg:col-span-2">
            <AppointmentForm
              formClass="space-y-4"
              parentClass="border-2 border-clinic-primary"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
