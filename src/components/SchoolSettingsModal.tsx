import React, { useState } from "react";
import { SchoolSettings } from "../types";
import { 
  Settings, 
  Upload, 
  Check, 
  RefreshCcw, 
  Building2, 
  GraduationCap, 
  ShieldCheck, 
  Image as ImageIcon,
  Mail
} from "lucide-react";
import { SchoolLogo } from "./SchoolLogo";

interface SchoolSettingsModalProps {
  settings: SchoolSettings;
  onSaveSettings: (newSettings: SchoolSettings) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const SchoolSettingsModal: React.FC<SchoolSettingsModalProps> = ({
  settings,
  onSaveSettings,
  isOpen = true,
  onClose,
}) => {
  const [formData, setFormData] = useState<SchoolSettings>({ ...settings });
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Handle local file selection for logo
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setFormData({
            ...formData,
            primaryLogoUrl: event.target.result as string,
            useCustomLogoUrl: true,
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onSaveSettings(formData);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      if (onClose) onClose();
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Settings className="w-7 h-7 text-indigo-600" />
            School Branding & Grading System Settings
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Configure primary school logo image, institution branding, term dates, and automated parent email defaults.
          </p>
        </div>

        {saveSuccess && (
          <div className="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center gap-1.5 animate-bounce">
            <Check className="w-4 h-4 text-emerald-600" /> Settings Saved!
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-6">
        
        {/* SECTION 1: PRIMARY LOGO SETTINGS */}
        <div className="space-y-4 border-b border-slate-100 pb-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-indigo-600" />
              Primary School Logo Configuration
            </h3>
            <span className="text-xs text-indigo-600 font-semibold">Displays on Header, Reports & Parent Portal</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
            
            {/* Live Logo Preview */}
            <div className="md:col-span-4 flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-slate-200 space-y-2">
              <SchoolLogo logoUrl={formData.primaryLogoUrl} size="xl" schoolName={formData.schoolName} />
              <span className="text-[11px] text-slate-500 font-medium">Live Crest Preview</span>
            </div>

            {/* Inputs for Logo Path / File */}
            <div className="md:col-span-8 space-y-3 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">
                  Primary Logo Image URL / File Path:
                </label>
                <input
                  type="text"
                  value={formData.primaryLogoUrl}
                  onChange={(e) => setFormData({ ...formData, primaryLogoUrl: e.target.value })}
                  placeholder="e.g. C:\Users\Eddyson\Downloads\pexels-joaquinrr-37476309.jpg or https://..."
                  className="w-full p-2.5 rounded-lg border border-slate-200 bg-white font-mono text-[11px] text-slate-800"
                />
              </div>

              <div className="flex items-center gap-3 pt-1">
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs cursor-pointer shadow-xs transition-colors">
                  <Upload className="w-4 h-4" /> Browse / Upload Image File From Disk
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, primaryLogoUrl: "/src/assets/images/school_logo_1785852522379.jpg" })}
                  className="px-3 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold text-xs transition-colors"
                >
                  Use Generated Emblem
                </button>
              </div>

              <p className="text-[11px] text-slate-500 leading-tight">
                Note: Local Windows file paths (like <code className="bg-slate-200 px-1 py-0.5 rounded text-slate-700">C:\Users\...</code>) require local file upload. Click <strong>"Browse / Upload Image File From Disk"</strong> to select your logo directly!
              </p>
            </div>

          </div>
        </div>

        {/* SECTION 2: INSTITUTION DETAILS */}
        <div className="space-y-4 border-b border-slate-100 pb-6">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-600" />
            Institution Details & Academic Terms
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">School Name</label>
              <input
                type="text"
                value={formData.schoolName}
                onChange={(e) => setFormData({ ...formData, schoolName: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">School Motto</label>
              <input
                type="text"
                value={formData.motto}
                onChange={(e) => setFormData({ ...formData, motto: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Current Academic Term</label>
              <select
                value={formData.currentTerm}
                onChange={(e) => setFormData({ ...formData, currentTerm: e.target.value as any })}
                className="w-full p-2.5 rounded-lg border border-slate-200 bg-white font-bold"
              >
                <option value="Term 1">Term 1</option>
                <option value="Term 2">Term 2</option>
                <option value="Term 3">Term 3</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Current Year</label>
              <input
                type="number"
                value={formData.currentYear}
                onChange={(e) => setFormData({ ...formData, currentYear: parseInt(e.target.value) || 2026 })}
                className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white font-mono font-bold"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Principal Name</label>
              <input
                type="text"
                value={formData.principalName}
                onChange={(e) => setFormData({ ...formData, principalName: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">School Admin Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: AUTOMATED NOTIFICATION SETTINGS */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Mail className="w-5 h-5 text-indigo-600" />
            Automated Parent Email Defaults
          </h3>

          <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl border border-purple-200 text-xs">
            <input
              type="checkbox"
              id="autoEmailSetting"
              checked={formData.autoSendReportEmails}
              onChange={(e) => setFormData({ ...formData, autoSendReportEmails: e.target.checked })}
              className="w-4 h-4 accent-purple-600 rounded cursor-pointer"
            />
            <label htmlFor="autoEmailSetting" className="text-slate-800 font-semibold cursor-pointer">
              Enable automatic email dispatching to parents when term report cards are generated
            </label>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={handleSave}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
          >
            Save School Configuration
          </button>
        </div>

      </div>
    </div>
  );
};
