"use client";

import { useState } from "react";
import {
  IoPersonAddOutline,
  IoStorefrontOutline,
  IoSettingsOutline,
  IoChevronDownOutline,
  IoCheckmarkCircleOutline,
} from "react-icons/io5";

export default function UserGuide() {
  const [activeGuide, setActiveGuide] = useState(null);

  const guides = [
    {
      title: "How to Sign Up",
      description: "Learn how to create your Procklist account.",
      icon: IoPersonAddOutline,
      steps: [
        "Click the \"Sign Up\" button on the top right.",
        "Enter any necessary information.",
        "Create a secure password.",
        "Agree to the Terms and Conditions and Privacy Policy.",
        "Submit your registration and verify your email.",
      ],
    },
    {
      title: "How to Set Up a Lister Page",
      description: "Learn how to showcase your services on Procklist.",
      icon: IoStorefrontOutline,
      steps: [
        "Sign in to your account.",
        "Navigate to the \"Browse\" page. Click \"Become a lister\" from the top right. (Refresh the page if the button is not visible)",
        "Complete your lister application.",
        "Upload your profile picture and banner.",
        "Write your About Me description.",
        "Add the services you offer and their prices.",
        "Set your availability.",
        "Review and submit your lister profile. (Changes can be made later, if need be)",
      ],
    },
    {
      title: "How to Edit Your Lister Profile",
      description: "Learn how to manage and update your listing.",
      icon: IoSettingsOutline,
      steps: [
        "Sign in to your account.",
        "Navigate to Settings.",
        "Open your lister profile settings.",
        "Update your profile pictures and description.",
        "Edit your services and prices.",
        "Update your availability.",
        "Save your changes.",
      ],
    },
  ];

  const toggleGuide = (index) => {
    setActiveGuide(activeGuide === index ? null : index);
  };

  return (
    <section className="w-full max-w-4xl mx-auto px-4 py-16">

      <div className="text-center mb-10">
        {/* <h2 className="text-2xl md:text-3xl font-bold uppercase">
          Procklist User Guide
        </h2> */}

        <p className="text-gray-600 mt-3">
          Everything you need to know to get started.
        </p>
      </div>

      <div className="space-y-4">

        {guides.map((guide, index) => {
          const Icon = guide.icon;
          const isOpen = activeGuide === index;

          return (
            <div
              key={index}
              className="border border-gray-300 rounded-lg overflow-hidden"
            >

              {/* Guide Header */}
              <button
                type="button"
                onClick={() => toggleGuide(index)}
                className="w-full flex items-center gap-4 p-4 text-left cursor-pointer"
              >

                <div className="p-3 rounded-lg">
                  <Icon className="text-2xl" />
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-base md:text-lg">
                    {guide.title}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {guide.description}
                  </p>
                </div>

                <IoChevronDownOutline
                  className={`text-xl transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />

              </button>

              {/* Guide Content */}
              {isOpen && (
                <div className="border-t border-gray-200 p-5">

                  <div className="space-y-5">

                    {guide.steps.map((step, stepIndex) => (
                      <div
                        key={stepIndex}
                        className="flex items-start gap-3"
                      >

                        <div>
                          <p className="font-medium text-sm text-gray-500">
                            STEP {stepIndex + 1}
                          </p>

                          <p className="text-sm md:text-base">
                            {step}
                          </p>
                        </div>

                      </div>
                    ))}

                  </div>

                </div>
              )}

            </div>
          );
        })}

      </div>

    </section>
  );
}
