import { NextResponse } from 'next/server';
import { generateJanMitraResponse } from '@/lib/gemini';
import { schemes } from '@/lib/schemes-data';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const { query, language } = await request.json();

    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    // Try to get the user's profile from Supabase if they are logged in
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    let userProfile = null;
    if (user) {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
        
      if (data) {
        userProfile = {
          name: data.name,
          age: data.age,
          gender: data.gender,
          state: data.state,
          occupation: data.occupation,
          income: data.income,
          category: data.category,
          disability: data.disability,
          student: data.student,
        };
      }

      // Log the query to search history
      await supabase.from('search_history').insert({
        user_id: user.id,
        query: { type: 'ask_janmitra', text: query, language }
      });
    }

    // Call the Gemini AI service
    const aiResponseText = await generateJanMitraResponse(
      query,
      userProfile,
      schemes,
      language || 'en'
    );

    return NextResponse.json({ response: aiResponseText });
  } catch (error: any) {
    console.error('API Route Error /api/chat:', error);
    return NextResponse.json(
      { error: 'An error occurred while processing your request. Please try again later.' },
      { status: 500 }
    );
  }
}
