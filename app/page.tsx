"use client";

import { useState, useEffect } from "react";
import { FrostedSidebar } from "@/components/FrostedSidebar";
import { ChatInterface } from "@/components/ChatInterface";
import { OnboardingModal } from "@/components/OnboardingModal";
import { MapViewer } from "@/components/MapViewer";

export default function Home() {
  const [profile, setProfile] = useState<{branch: string, semester: string} | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mapState, setMapState] = useState<"closed" | "minimized" | "maximized">("closed");

  useEffect(() => {
    const saved = localStorage.getItem("bvm_student_profile");
    if (!saved) {
      setIsModalOpen(true);
    } else {
      setProfile(JSON.parse(saved));
    }
  }, []);

  const handleProfileComplete = (data: { branch: string, semester: string }) => {
    setProfile(data);
    setIsModalOpen(false);
  };

  return (
    <div className="flex h-screen w-full bg-[var(--bg)] overflow-hidden font-sans">
      <OnboardingModal isOpen={isModalOpen} onComplete={handleProfileComplete} />
      <MapViewer mapState={mapState} setMapState={setMapState} />
      
      {/* Global background effects for high-end aesthetic */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[var(--brand)]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[150px]" />
      </div>

      <div className="flex w-full h-full max-w-[1600px] mx-auto relative z-10">
        <FrostedSidebar profile={profile} onOpenMap={() => setMapState("minimized")} />
        <ChatInterface profile={profile} onEditProfile={() => setIsModalOpen(true)} />
      </div>
    </div>
  );
}
