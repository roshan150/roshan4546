import React, { useState } from "react";
import { Award, GraduationCap } from "lucide-react";

interface SchoolLogoProps {
  logoUrl?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showText?: boolean;
  schoolName?: string;
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({
  logoUrl,
  size = "md",
  className = "",
  showText = false,
  schoolName = "CBC & High School Academy",
}) => {
  const [imageError, setImageError] = useState(false);

  // Default fallback image generated in assets
  const fallbackGeneratedImage = "/src/assets/images/school_logo_1785852522379.jpg";

  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-11 h-11 text-sm",
    lg: "w-16 h-16 text-base",
    xl: "w-24 h-24 text-xl",
  };

  const isLocalWindowsPath = logoUrl && (logoUrl.startsWith("C:\\") || logoUrl.startsWith("c:\\") || logoUrl.includes("\\Downloads\\"));

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`relative flex items-center justify-center shrink-0 rounded-xl overflow-hidden shadow-sm border border-slate-200 bg-white ${sizeClasses[size]}`}>
        {!imageError && logoUrl && !isLocalWindowsPath ? (
          <img
            src={logoUrl}
            alt="School Crest Logo"
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : !imageError && fallbackGeneratedImage ? (
          <img
            src={fallbackGeneratedImage}
            alt="CBC School Logo Crest"
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-indigo-700 via-blue-800 to-sky-900 text-white flex items-center justify-center p-1.5">
            <GraduationCap className="w-2/3 h-2/3 stroke-[1.75]" />
          </div>
        )}
      </div>

      {showText && (
        <div>
          <h1 className="font-bold text-slate-900 leading-tight tracking-tight text-base sm:text-lg">
            {schoolName}
          </h1>
          <p className="text-xs text-indigo-600 font-medium flex items-center gap-1">
            <Award className="w-3 h-3 text-amber-500" /> Competency-Based & High School Grading System
          </p>
        </div>
      )}
    </div>
  );
};
