'use client';

interface DashboardProps {
  userProfile: any;
}

export default function Dashboard({ userProfile }: DashboardProps) {
  const today = new Date().getDate();
  const currentDay = Math.min(today, userProfile.studyPlan.length);
  const progress = Math.round((currentDay / userProfile.studyPlan.length) * 100);

  const getTodayTopic = () => {
    if (currentDay <= userProfile.studyPlan.length) {
      return userProfile.studyPlan[currentDay - 1];
    }
    return null;
  };

  const todayTopic = getTodayTopic();

  return (
    <div className="space-y-6">
      {/* 사용자 프로필 */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
            {userProfile.name.charAt(0)}
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">{userProfile.name}님</h3>
            <p className="text-sm text-gray-600">{userProfile.preferredLanguage} 학습자</p>
          </div>
        </div>
        
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">학습 수준</span>
            <span className="font-medium">{userProfile.currentLevel === 'beginner' ? '초급자' : '중급자'}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">일일 학습 시간</span>
            <span className="font-medium">{userProfile.studyTime}</span>
          </div>
        </div>
      </div>

      {/* 학습 진도 */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-800 mb-4">학습 진도</h3>
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">전체 진행률</span>
            <span className="font-medium text-blue-600">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        <div className="text-center text-sm text-gray-600">
          {currentDay}일차 / {userProfile.studyPlan.length}일
        </div>
      </div>

      {/* 오늘의 학습 */}
      {todayTopic && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-gray-800 mb-4">오늘의 학습</h3>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
            <div className="text-sm text-blue-600 font-medium mb-2">Day {todayTopic.day}</div>
            <h4 className="font-semibold text-gray-800 mb-2">{todayTopic.topic}</h4>
            <div className="flex items-center text-sm text-gray-600">
              <span className="mr-2">⏱️</span>
              <span>{todayTopic.duration}</span>
            </div>
          </div>
        </div>
      )}

      {/* 학습 목표 */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-800 mb-4">학습 목표</h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          {userProfile.goal}
        </p>
      </div>

      {/* 빠른 액션 */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="font-semibold text-gray-800 mb-4">빠른 액션</h3>
        <div className="space-y-3">
          <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            📚 학습 계획 보기
          </button>
          <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
            🎯 목표 수정하기
          </button>
          <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors">
            📊 진도 리포트
          </button>
        </div>
      </div>
    </div>
  );
}
