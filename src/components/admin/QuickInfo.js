import { Users, Tent, UserCheck,Stethoscope } from "lucide-react";

export default function QuickInfo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Total Migrants */}
      <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-blue-500 flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-600">Total Migrants</p>
          <p className="text-3xl font-bold text-gray-800">1,42,830</p>
          <p className="text-sm text-green-600 mt-1">+234 this week</p>
        </div>
        <div className="bg-blue-100 p-3 rounded-full">
          <Users className="h-6 w-6 text-blue-600"/>
        </div>
      </div>

      {/* Active Health Camps */}
      <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500 flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-600">Active Health Camps</p>
          <p className="text-3xl font-bold text-gray-800">87</p>
          <p className="text-sm text-gray-500 mt-1">Across Kerala</p>
        </div>
        <div className="bg-green-100 p-3 rounded-full">
          <Tent className="h-6 w-6 text-green-600" />
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-green-500 flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-600">Active Doctor</p>
          <p className="text-3xl font-bold text-gray-800">870</p>
          <p className="text-sm text-gray-500 mt-1">Across Kerala</p>
        </div>
        <div className="bg-green-100 p-3 rounded-full">
          <Stethoscope className="h-6 w-6 text-blue-600"/>
        </div>
      </div>

      {/* Pending Verifications */}
      <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-yellow-500 flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-600">Pending Verifications</p>
          <p className="text-3xl font-bold text-gray-800">5</p>
          <p className="text-sm text-yellow-600 mt-1">Requires attention</p>
        </div>
        <div className="bg-yellow-100 p-3 rounded-full">
          <UserCheck className="h-6 w-6 text-yellow-600" />
        </div>
      </div>
      
    </div>
  );
}
