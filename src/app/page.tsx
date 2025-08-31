'use client';

import { useState } from 'react';
import ChatInterface from '@/components/ChatInterface';
import OnboardingForm from '@/components/OnboardingForm';
import Dashboard from '@/components/Dashboard';

export default function Home() {
  const [userProfile, setUserProfile] = useState<any>(null);
  const [showChat, setShowChat] = useState(false);

  const handleOnboardingComplete = (profile: any) => {
    setUserProfile(profile);
    setShowChat(true);
  };

  if (!userProfile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              🚀 AI 스터디 멘토
            </h1>
            <p className="text-xl text-gray-600">
              프로그래밍 입문자를 위한 맞춤형 AI 멘토링 서비스
            </p>
          </div>
          <OnboardingForm onComplete={handleOnboardingComplete} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <Dashboard userProfile={userProfile} />
          </div>
          <div className="lg:col-span-3">
            <ChatInterface userProfile={userProfile} />
          </div>
        </div>
      </div>
    </div>
  );
}
