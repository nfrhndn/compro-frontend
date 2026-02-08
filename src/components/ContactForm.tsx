import React, { useState } from "react";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";

interface FormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  meetingDate: string;
  interest: string;
  budget: string;
  projectBrief: string;
}

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phoneNumber: "",
    meetingDate: "",
    interest: "",
    budget: "",
    projectBrief: "",
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
    } else if (!/^\+?[\d\s\-()]+$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Phone number is invalid";
    }

    if (!formData.meetingDate) {
      newErrors.meetingDate = "Meeting date is required";
    }

    if (!formData.interest) {
      newErrors.interest = "Please select your interest";
    }

    if (!formData.budget.trim()) {
      newErrors.budget = "Budget is required";
    }

    if (!formData.projectBrief.trim()) {
      newErrors.projectBrief = "Project brief is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      console.log("Form submitted:", formData);
      alert("Appointment booked successfully!");
    }
  };

  return (
    <section className="flex w-[700px] flex-col items-start gap-[18px] shadow-[0px_10px_30px_0px_rgba(209,212,223,0.25)] h-[680px] max-w-[700px] bg-white rounded-[20px] left-[505px] top-[212px] max-md:static max-md:w-full max-md:max-w-none max-md:h-auto max-md:mx-0 max-md:left-auto max-md:top-auto max-sm:gap-[15px] max-sm:p-4 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full space-y-[18px] max-sm:space-y-4"
      >
        {/* Name and Email Row */}
        <div className="flex items-center gap-[18px] w-full max-md:flex-col max-md:gap-4">
          <div className="flex flex-col items-start gap-2 flex-1">
            <label className="text-[#080735] text-base font-semibold">
              Complete Name
            </label>
            <div className="relative w-full">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M9.11992 8.1525C9.04492 8.145 8.95492 8.145 8.87242 8.1525C7.08742 8.0925 5.66992 6.63 5.66992 4.83C5.66992 2.9925 7.15492 1.5 8.99992 1.5C10.8374 1.5 12.3299 2.9925 12.3299 4.83C12.3224 6.63 10.9049 8.0925 9.11992 8.1525Z"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5.37004 10.92C3.55504 12.135 3.55504 14.115 5.37004 15.3225C7.43254 16.7025 10.815 16.7025 12.8775 15.3225C14.6925 14.1075 14.6925 12.1275 12.8775 10.92C10.8225 9.5475 7.44004 9.5475 5.37004 10.92Z"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <Input
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Write your complete name"
                className="pl-12 h-12 w-full rounded-xl border border-[#E8EAF2] bg-whitepr-3 py-3 text-base text-[#080735] placeholder:text-[#080735] focus:border-[#312ECB] focus:outline-none focus:ring-1 focus:ring-[#312ECB]"
              />
            </div>
            {errors.fullName && (
              <span className="text-red-500 text-sm">{errors.fullName}</span>
            )}
          </div>

          <div className="flex flex-col items-start gap-2 flex-1">
            <label className="text-[#080735] text-base font-semibold">
              Email Address
            </label>
            <div className="relative w-full">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.75 15.375H5.25C3 15.375 1.5 14.25 1.5 11.625V6.375C1.5 3.75 3 2.625 5.25 2.625H12.75C15 2.625 16.5 3.75 16.5 6.375V11.625C16.5 14.25 15 15.375 12.75 15.375Z"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12.75 6.75L10.4025 8.625C9.63 9.24 8.3625 9.24 7.59 8.625L5.25 6.75"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Write your email address"
                className="pl-12 h-12 w-full rounded-xl border border-[#E8EAF2] bg-whitepr-3 py-3 text-base text-[#080735] placeholder:text-[#080735] focus:border-[#312ECB] focus:outline-none focus:ring-1 focus:ring-[#312ECB]"
              />
            </div>
            {errors.email && (
              <span className="text-red-500 text-sm">{errors.email}</span>
            )}
          </div>
        </div>

        {/* Phone and Date Row */}
        <div className="flex items-start gap-[18px] w-full max-md:flex-col max-md:gap-4">
          <div className="flex flex-col items-start gap-2 flex-1">
            <label className="text-[#080735] text-base font-semibold">
              Phone Number
            </label>
            <div className="relative w-full">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M16.4775 13.7475C16.4775 14.0175 16.4175 14.295 16.29 14.565C16.1625 14.835 15.9975 15.09 15.78 15.33C15.4125 15.735 15.0075 16.0275 14.55 16.215C14.1 16.4025 13.6125 16.5 13.0875 16.5C12.3225 16.5 11.505 16.32 10.6425 15.9525C9.78 15.585 8.9175 15.09 8.0625 14.4675C7.2 13.8375 6.3825 13.14 5.6025 12.3675C4.83 11.5875 4.1325 10.77 3.51 9.915C2.895 9.06 2.4 8.205 2.04 7.3575C1.68 6.5025 1.5 5.685 1.5 4.905C1.5 4.395 1.59 3.9075 1.77 3.4575C1.95 3 2.235 2.58 2.6325 2.205C3.1125 1.7325 3.6375 1.5 4.1925 1.5C4.4025 1.5 4.6125 1.545 4.8 1.635C4.995 1.725 5.1675 1.86 5.3025 2.055L7.0425 4.5075C7.1775 4.695 7.275 4.8675 7.3425 5.0325C7.41 5.19 7.4475 5.3475 7.4475 5.49C7.4475 5.67 7.395 5.85 7.29 6.0225C7.1925 6.195 7.05 6.375 6.87 6.555L6.3 7.1475C6.2175 7.23 6.18 7.3275 6.18 7.4475C6.18 7.5075 6.1875 7.56 6.2025 7.62C6.225 7.68 6.2475 7.725 6.2625 7.77C6.3975 8.0175 6.63 8.34 6.96 8.73C7.2975 9.12 7.6575 9.5175 8.0475 9.915C8.4525 10.3125 8.8425 10.68 9.24 11.0175C9.63 11.3475 9.9525 11.5725 10.2075 11.7075C10.245 11.7225 10.29 11.745 10.3425 11.7675C10.4025 11.79 10.4625 11.7975 10.53 11.7975C10.6575 11.7975 10.755 11.7525 10.8375 11.67L11.4075 11.1075C11.595 10.92 11.775 10.7775 11.9475 10.6875C12.12 10.5825 12.2925 10.53 12.48 10.53C12.6225 10.53 12.7725 10.56 12.9375 10.6275C13.1025 10.695 13.275 10.7925 13.4625 10.92L15.945 12.6825C16.14 12.8175 16.275 12.975 16.3575 13.1625C16.4325 13.35 16.4775 13.5375 16.4775 13.7475Z"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                  />
                </svg>
              </div>
              <Input
                name="phoneNumber"
                type="tel"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                placeholder="Enter your phone number"
                className="pl-12 h-12 w-full rounded-xl border border-[#E8EAF2] bg-whitepr-3 py-3 text-base text-[#080735] placeholder:text-[#080735] focus:border-[#312ECB] focus:outline-none focus:ring-1 focus:ring-[#312ECB]"
              />
            </div>
            {errors.phoneNumber && (
              <span className="text-red-500 text-sm">{errors.phoneNumber}</span>
            )}
          </div>

          <div className="flex flex-col items-start gap-2 flex-1">
            <label className="text-[#080735] text-base font-semibold">
              Meeting Date
            </label>
            <div className="relative w-full">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 z-10">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6 1.5V3.75"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 1.5V3.75"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2.625 6.8175H15.375"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M15.75 6.375V12.75C15.75 15 14.625 16.5 12 16.5H6C3.375 16.5 2.25 15 2.25 12.75V6.375C2.25 4.125 3.375 2.625 6 2.625H12C14.625 2.625 15.75 4.125 15.75 6.375Z"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.771 10.275H11.7778"
                    stroke="#080735"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.771 12.525H11.7778"
                    stroke="#080735"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8.99661 10.275H9.00335"
                    stroke="#080735"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8.99661 12.525H9.00335"
                    stroke="#080735"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.22073 10.275H6.22747"
                    stroke="#080735"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.22073 12.525H6.22747"
                    stroke="#080735"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <Input
                name="meetingDate"
                type="date"
                value={formData.meetingDate}
                onChange={handleInputChange}
                className="pl-12 h-12 w-full rounded-xl border border-[#E8EAF2] bg-whitepr-3 py-3 text-base text-[#080735] focus:border-[#312ECB] focus:outline-none focus:ring-1 focus:ring-[#312ECB]"
              />
            </div>
            {errors.meetingDate && (
              <span className="text-red-500 text-sm">{errors.meetingDate}</span>
            )}
          </div>
        </div>

        {/* Interest and Budget Row */}
        <div className="flex items-start gap-[18px] w-full max-md:flex-col max-md:gap-4">
          <div className="flex flex-col items-start gap-2 flex-1">
            <label className="text-[#080735] text-base font-semibold">
              Your Interest
            </label>
            <div className="relative w-full">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 z-10">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.75 16.5H17.25"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14.835 16.5075V13.1625"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14.85 8.16751C13.935 8.16751 13.2 8.90252 13.2 9.81752V11.52C13.2 12.435 13.935 13.17 14.85 13.17C15.765 13.17 16.5 12.435 16.5 11.52V9.81752C16.5 8.90252 15.765 8.16751 14.85 8.16751Z"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M1.57495 16.5V4.52252C1.57495 3.01502 2.32499 2.25751 3.81749 2.25751H8.48997C9.98247 2.25751 10.725 3.01502 10.725 4.52252V16.5"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.3501 6.1875H8.06261"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.3501 9H8.06261"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M6.1875 16.5V13.6875"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeMiterlimit="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <Select
                value={formData.interest}
                onValueChange={(value) =>
                  handleInputChange({
                    target: { name: "interest", value },
                  } as React.ChangeEvent<HTMLSelectElement>)
                }
              >
                <SelectTrigger className="pl-12 h-12 w-full rounded-xl border border-[#E8EAF2] bg-whitepr-3 py-3 text-base text-[#080735] focus:border-[#312ECB] focus:outline-none focus:ring-1 focus:ring-[#312ECB]">
                  <SelectValue placeholder="Choose a project" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general-contract">
                    General Contract
                  </SelectItem>
                  <SelectItem value="building-assessment">
                    Building Assessment
                  </SelectItem>
                  <SelectItem value="3d-paper-builder">
                    3D Paper Builder
                  </SelectItem>
                  <SelectItem value="legal-constructions">
                    Legal Constructions
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            {errors.interest && (
              <span className="text-red-500 text-sm">{errors.interest}</span>
            )}
          </div>

          <div className="flex flex-col items-start gap-2 flex-1">
            <label className="text-[#080735] text-base font-semibold">
              Budget Available
            </label>
            <div className="relative w-full">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.50391 10.7474C6.50391 11.7149 7.24641 12.4949 8.16891 12.4949H10.0514C10.8539 12.4949 11.5064 11.8124 11.5064 10.9724C11.5064 10.0574 11.1089 9.73488 10.5164 9.52488L7.49391 8.47488C6.90141 8.26488 6.50391 7.94238 6.50391 7.02738C6.50391 6.18738 7.15641 5.50488 7.95891 5.50488H9.84141C10.7639 5.50488 11.5064 6.28488 11.5064 7.25238"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 4.5V13.5"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.25 16.5H6.75C3 16.5 1.5 15 1.5 11.25V6.75C1.5 3 3 1.5 6.75 1.5H11.25C15 1.5 16.5 3 16.5 6.75V11.25C16.5 15 15 16.5 11.25 16.5Z"
                    stroke="#080735"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <Input
                name="budget"
                value={formData.budget}
                onChange={handleInputChange}
                placeholder="What is your budget"
                className="pl-12 h-12 w-full rounded-xl border border-[#E8EAF2] bg-whitepr-3 py-3 text-base text-[#080735] placeholder:text-[#080735] focus:border-[#312ECB] focus:outline-none focus:ring-1 focus:ring-[#312ECB]"
              />
            </div>
            {errors.budget && (
              <span className="text-red-500 text-sm">{errors.budget}</span>
            )}
          </div>
        </div>

        {/* Project Brief */}
        <div className="flex flex-col items-start gap-2 w-full">
          <label className="text-[#080735] text-base font-semibold">
            Project Brief
          </label>
          <div className="relative w-full">
            <div className="absolute left-3 top-4">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.375 14.25H6C3 14.25 1.5 13.5 1.5 9.75V6C1.5 3 3 1.5 6 1.5H12C15 1.5 16.5 3 16.5 6V9.75C16.5 12.75 15 14.25 12 14.25H11.625C11.3925 14.25 11.1675 14.3625 11.025 14.55L9.9 16.05C9.405 16.71 8.595 16.71 8.1 16.05L6.975 14.55C6.855 14.385 6.5775 14.25 6.375 14.25Z"
                  stroke="#080735"
                  strokeWidth="1.5"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M5.25 6H12.75"
                  stroke="#080735"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M5.25 9.75H9.75"
                  stroke="#080735"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <Textarea
              name="projectBrief"
              value={formData.projectBrief}
              onChange={handleInputChange}
              placeholder="Tell us the project brief"
              className="pl-12 pt-3 min-h-[200px] w-full rounded-xl border border-[#E8EAF2] bg-whitepr-3 py-3 text-base text-[#080735] placeholder:text-[#080735] focus:border-[#312ECB] focus:outline-none focus:ring-1 focus:ring-[#312ECB] resize-none"
            />
          </div>
          {errors.projectBrief && (
            <span className="text-red-500 text-sm">{errors.projectBrief}</span>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full h-14 text-base font-bold bg-[#312ECB] text-white hover:bg-[#312ECB]/90 focus:ring-[#312ECB] shadow-[0px_12px_30px_0px_rgba(49,46,203,0.40)] rounded-xl"
        >
          Book Appointment
        </Button>
      </form>
    </section>
  );
};
