import AppLayout from "@/components/Layout/AppLayout";
import { User, Mail, Phone, MapPin, Briefcase, Calendar, Pencil, } from "lucide-react";
const profileItems = [ { icon: Mail, label: "Email Address", value: "roli@example.com", }, { icon: Phone, label: "Phone Number", value: "+91 98765 43210", }, { icon: Calendar, label: "Date of Birth", value: "15 March 1999", }, { icon: Briefcase, label: "Occupation", value: "Software Engineer", }, { icon: MapPin, label: "Address", value: "Mumbai, Maharashtra, India", }, ];
export default function ProfilePage() { return ( <AppLayout> <div className="mx-auto max-w-6xl"> <div className="mb-8"> <h1 className="text-3xl font-bold"> My Profile </h1></div>

  {/* Profile Card */}
  <div className="rounded-xl bg-white p-6 shadow-sm">
    <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-3xl font-bold text-blue-600">
        R
      </div>

      <div className="flex-1">
        <h2 className="text-xl font-semibold text-gray-900">
          Roli Saxena
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Customer ID: QV102938
        </p>

        <span className="mt-3 inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-600">
          Account Active
        </span>
      </div>

      <button className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
        <Pencil size={16} />
        Edit Profile
      </button>
    </div>
  </div>

  {/* Personal Information */}
  <div className="rounded-xl bg-white p-6 shadow-sm">
    <div className="mb-6 flex items-center gap-3">
      <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
        <User size={20} />
      </div>

      <div>
        <h2 className="font-semibold text-gray-900">
          Personal Information
        </h2>

        <p className="text-sm text-gray-500">
          Your registered account information
        </p>
      </div>
    </div>

    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {profileItems.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.label}
            className="flex gap-4 rounded-lg border border-gray-100 p-4"
          >
            <div className="rounded-lg bg-gray-50 p-3 text-gray-600">
              <Icon size={20} />
            </div>

            <div>
              <p className="text-xs text-gray-500">{item.label}</p>
              <p className="mt-1 font-medium text-gray-900">
                {item.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  </div>

  {/* Account Status */}
  <div className="rounded-xl bg-white p-6 shadow-sm">
    <h2 className="font-semibold text-gray-900">Account Information</h2>

    <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
      <div>
        <p className="text-sm text-gray-500">Customer ID</p>
        <p className="mt-1 font-medium text-gray-900">QV102938</p>
      </div>

      <div>
        <p className="text-sm text-gray-500">Account Since</p>
        <p className="mt-1 font-medium text-gray-900">January 2022</p>
      </div>

      <div>
        <p className="text-sm text-gray-500">Account Status</p>
        <p className="mt-1 font-medium text-green-600">Active</p>
      </div>
    </div>
  </div>
</div>
</AppLayout>
); }