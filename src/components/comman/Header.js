import React from "react";
import { Link } from "react-router-dom";

export default function Header({type}) {
  return (
    <div className="w-full h-20">
        <nav className="fixed top-0 left-0 right-0 w-full h-20 z-50">
            <div className="flex items-center justify-between h-20 bg-white shadow-md px-6 sticky top-0 z-20">
            <h2 id="page-title" className="text-2xl font-semibold text-gray-800">
                Arogya Connect
            </h2>
            {type === "home" ? <div className="flex items-center space-x-4">
                <Link to="/login">
                    <div className=" py-2 px-4 rounded-lg hover:border ">
                        <p className="font-semibold text-sm">Admin</p>
                        <p className="text-xs text-gray-500 hover:underline ">Login / Register →</p>
                    </div>
                </Link>
            </div> : <div className="flex items-center space-x-4">

                <div className="flex items-center space-x-2">
                    <img
                        src="https://placehold.co/40x40/E2E8F0/4A5568?text=A"
                        alt="Admin"
                        className="w-10 h-10 rounded-full"
                    />
                    <div>
                        <p className="font-semibold text-sm">Anjali Sharma</p>
                        <p className="text-xs text-gray-500">Health Official</p>
                    </div>
                </div>
            </div>}
            
            </div>
        </nav>
    </div>
    
    
  );
}
