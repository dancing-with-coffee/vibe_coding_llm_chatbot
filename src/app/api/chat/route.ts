import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { message, userProfile } = await request.json();

    if (!message) {
      return NextResponse.json({ error: '메시지가 필요합니다.' }, { status: 400 });
    }

    // 사용자 프로필을 기반으로 한 맞춤형 프롬프트 생성
    const systemPrompt = `당신은 프로그래밍 입문자를 위한 친근하고 전문적인 AI 스터디 멘토입니다. GPT-5의 강력한 능력을 활용하여 최고 품질의 답변을 제공하세요.

사용자 정보:
- 이름: ${userProfile.name}
- 학습 언어: ${userProfile.preferredLanguage}
- 현재 수준: ${userProfile.currentLevel === 'beginner' ? '초급자' : '중급자'}
- 일일 학습 시간: ${userProfile.studyTime}
- 학습 목표: ${userProfile.goal}

지침:
1. 사용자의 수준에 맞는 상세하고 정확한 설명을 제공하세요
2. 실행 가능한 코드 예제를 포함하여 설명하세요
3. 실용적이고 실습 가능한 조언과 팁을 제공하세요
4. 친근하고 격려하는 톤을 유지하세요
5. 한국어로 답변하세요
6. GPT-5의 강점을 살려 더 깊이 있고 유용한 답변을 제공하세요
7. 필요시 단계별 설명이나 추가 학습 리소스를 제안하세요

현재 학습 주제: ${userProfile.studyPlan ? userProfile.studyPlan[Math.min(new Date().getDate() - 1, userProfile.studyPlan.length - 1)]?.topic || '프로그래밍 기초' : '프로그래밍 기초'}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message }
      ],
      max_tokens: 800,
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content || '죄송합니다. 응답을 생성할 수 없습니다.';

    return NextResponse.json({ 
      response,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' }, 
      { status: 500 }
    );
  }
}
