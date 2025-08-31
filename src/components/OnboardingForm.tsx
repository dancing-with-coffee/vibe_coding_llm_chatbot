'use client';

import { useState } from 'react';

interface OnboardingFormProps {
  onComplete: (profile: any) => void;
}

export default function OnboardingForm({ onComplete }: OnboardingFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    experience: '',
    goal: '',
    preferredLanguage: '',
    studyTime: '',
    currentLevel: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 6) {
      setStep(step + 1);
    }
  };

  const handleSubmit = () => {
    const profile = {
      ...formData,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      progress: 0,
      studyPlan: generateStudyPlan(formData)
    };
    onComplete(profile);
  };

  const generateStudyPlan = (data: any) => {
    const plans = {
      beginner: [
        { day: 1, topic: '프로그래밍 기초 개념', duration: '30분' },
        { day: 2, topic: '변수와 데이터 타입', duration: '45분' },
        { day: 3, topic: '조건문과 반복문', duration: '60분' },
        { day: 4, topic: '함수와 스코프', duration: '60분' },
        { day: 5, topic: '배열과 객체', duration: '45분' },
        { day: 6, topic: '실습 프로젝트', duration: '90분' },
        { day: 7, topic: '복습 및 정리', duration: '30분' }
      ],
      intermediate: [
        { day: 1, topic: '고급 함수 개념', duration: '60분' },
        { day: 2, topic: '비동기 프로그래밍', duration: '90분' },
        { day: 3, topic: '에러 처리', duration: '45분' },
        { day: 4, topic: '모듈 시스템', duration: '60분' },
        { day: 5, topic: '테스트 작성', duration: '75분' },
        { day: 6, topic: '프로젝트 구조화', duration: '90분' },
        { day: 7, topic: '코드 리뷰', duration: '45분' }
      ]
    };

    return data.currentLevel === 'beginner' ? plans.beginner : plans.intermediate;
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-6">안녕하세요! 👋</h2>
            <p className="text-gray-600 mb-8">프로그래밍 학습을 도와드릴게요. 몇 가지 질문에 답해주세요.</p>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">이름을 알려주세요</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="홍길동"
              />
            </div>
            <button
              onClick={handleNext}
              disabled={!formData.name.trim()}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
            >
              다음
            </button>
          </div>
        );

      case 2:
        return (
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-6">프로그래밍 경험이 있나요? 🤔</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {['전혀 없음', '기초 수준', '중급 수준'].map((exp) => (
                <button
                  key={exp}
                  onClick={() => handleInputChange('experience', exp)}
                  className={`p-4 border-2 rounded-lg transition-colors ${
                    formData.experience === exp
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {exp}
                </button>
              ))}
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                이전
              </button>
              <button
                onClick={handleNext}
                disabled={!formData.experience}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
              >
                다음
              </button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-6">어떤 언어를 배우고 싶나요? 💻</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {['JavaScript', 'Python', 'Java', 'C++', 'HTML/CSS', 'React', 'Node.js', '기타'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => handleInputChange('preferredLanguage', lang)}
                  className={`p-4 border-2 rounded-lg transition-colors ${
                    formData.preferredLanguage === lang
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                이전
              </button>
              <button
                onClick={handleNext}
                disabled={!formData.preferredLanguage}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
              >
                다음
              </button>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-6">하루에 얼마나 공부할 수 있나요? ⏰</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {['30분', '1시간', '2시간', '3시간', '4시간 이상'].map((time) => (
                <button
                  key={time}
                  onClick={() => handleInputChange('studyTime', time)}
                  className={`p-4 border-2 rounded-lg transition-colors ${
                    formData.studyTime === time
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                이전
              </button>
              <button
                onClick={handleNext}
                disabled={!formData.studyTime}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
              >
                다음
              </button>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-6">현재 학습 수준을 선택해주세요 📚</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {[
                { level: 'beginner', title: '초급자', desc: '프로그래밍 기초부터 시작' },
                { level: 'intermediate', title: '중급자', desc: '심화 개념과 실습 중심' }
              ].map(({ level, title, desc }) => (
                <button
                  key={level}
                  onClick={() => handleInputChange('currentLevel', level)}
                  className={`p-6 border-2 rounded-lg transition-colors text-left ${
                    formData.currentLevel === level
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-semibold text-lg">{title}</div>
                  <div className="text-sm opacity-80">{desc}</div>
                </button>
              ))}
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                이전
              </button>
              <button
                onClick={handleNext}
                disabled={!formData.currentLevel}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
              >
                다음
              </button>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-6">학습 목표를 설정해주세요 🎯</h2>
            <div className="mb-8">
              <textarea
                value={formData.goal}
                onChange={(e) => handleInputChange('goal', e.target.value)}
                className="w-full max-w-2xl px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={4}
                placeholder="예: JavaScript로 간단한 웹 애플리케이션 만들기, 취업을 위한 포트폴리오 완성하기 등"
              />
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                이전
              </button>
              <button
                onClick={handleSubmit}
                disabled={!formData.goal.trim()}
                className="bg-green-600 text-white px-8 py-3 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-700"
              >
                학습 시작하기! 🚀
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-500">진행률</span>
            <span className="text-sm font-medium text-blue-600">{Math.round((step / 6) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 6) * 100}%` }}
            ></div>
          </div>
        </div>
        
        {renderStep()}
      </div>
    </div>
  );
}
