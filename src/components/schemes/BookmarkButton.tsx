'use client';

import React, { useState, useEffect } from 'react';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function BookmarkButton({ schemeId }: { schemeId: string }) {
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const checkSavedState = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      setUserId(user.id);

      const { data } = await supabase
        .from('saved_schemes')
        .select('id')
        .eq('user_id', user.id)
        .eq('scheme_id', schemeId)
        .single();

      if (data) setIsSaved(true);
    };

    checkSavedState();
  }, [schemeId, supabase]);

  const toggleBookmark = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent triggering any parent links/actions
    e.stopPropagation();

    if (!userId) {
      alert("Please log in to save schemes.");
      return;
    }

    setIsSaving(true);
    try {
      if (isSaved) {
        await supabase
          .from('saved_schemes')
          .delete()
          .eq('user_id', userId)
          .eq('scheme_id', schemeId);
        setIsSaved(false);
      } else {
        await supabase
          .from('saved_schemes')
          .insert({ user_id: userId, scheme_id: schemeId });
        setIsSaved(true);
      }
    } catch (error) {
      console.error("Error toggling bookmark:", error);
    } finally {
      setIsSaving(false);
    }
  };

  if (!userId) return null; // Optionally hide if not logged in

  return (
    <button
      onClick={toggleBookmark}
      disabled={isSaving}
      className={`p-2 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:ring-offset-1 ${
        isSaved 
          ? 'bg-[#138808]/10 text-[#138808] hover:bg-[#138808]/20' 
          : 'bg-gray-100 text-gray-400 hover:bg-gray-200 dark:bg-white/5 dark:text-gray-400 dark:hover:bg-white/10'
      }`}
      aria-label={isSaved ? "Remove from saved schemes" : "Save scheme"}
    >
      {isSaved ? <BookmarkCheck size={20} className="fill-[#138808] text-[#138808]" /> : <Bookmark size={20} />}
    </button>
  );
}
