'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { FileText, Upload, CheckCircle2, AlertCircle } from 'lucide-react'

type Document = {
  id: string;
  document_type: string;
  status: 'Pending' | 'Uploaded' | 'Verified';
  uploaded_at: string | null;
}

export default function DocumentsPage() {
  const supabase = createClient()
  const [loading, setLoading] = useState(true)
  const [documents, setDocuments] = useState<Document[]>([])

  useEffect(() => {
    const fetchDocuments = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data, error } = await supabase
          .from('documents')
          .select('*')
          .eq('user_id', user.id)
          .order('document_type', { ascending: true })
        
        if (data && !error) {
          setDocuments(data as Document[])
        }
      }
      setLoading(false)
    }

    fetchDocuments()
  }, [supabase])

  const markAsUploaded = async (id: string) => {
    const { error } = await supabase
      .from('documents')
      .update({ status: 'Uploaded', uploaded_at: new Date().toISOString() })
      .eq('id', id)

    if (!error) {
      setDocuments(docs => docs.map(d => d.id === id ? { ...d, status: 'Uploaded', uploaded_at: new Date().toISOString() } : d))
    }
  }

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading documents...</div>
  }

  return (
    <div className="animate-fade-in max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Document Vault</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Keep track of your required government documents in one place.
        </p>
      </div>

      <div className="bg-white dark:bg-[#111640] rounded-2xl border border-gray-100 dark:border-white/10 overflow-hidden">
        <div className="p-6 border-b border-gray-100 dark:border-white/10 bg-gray-50 dark:bg-white/[0.02]">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <FileText size={20} className="text-[#138808]" />
            Required Documents Checklist
          </h2>
        </div>

        <div className="divide-y divide-gray-100 dark:divide-white/10">
          {documents.map(doc => (
            <div key={doc.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors hover:bg-gray-50 dark:hover:bg-white/[0.02]">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl flex-shrink-0
                  ${doc.status === 'Verified' ? 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400' : 
                    doc.status === 'Uploaded' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' : 
                    'bg-amber-100 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400'}`}>
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{doc.document_type}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    {doc.status === 'Pending' && <AlertCircle size={14} className="text-amber-500" />}
                    {doc.status === 'Uploaded' && <Upload size={14} className="text-blue-500" />}
                    {doc.status === 'Verified' && <CheckCircle2 size={14} className="text-green-500" />}
                    <span className="text-sm text-gray-500 dark:text-gray-400">{doc.status}</span>
                  </div>
                </div>
              </div>

              {doc.status === 'Pending' ? (
                <button 
                  onClick={() => markAsUploaded(doc.id)}
                  className="px-4 py-2 border border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35]/10 font-medium rounded-lg text-sm transition-colors"
                >
                  Mark Uploaded
                </button>
              ) : (
                <div className="text-sm text-gray-400">
                  {doc.uploaded_at ? new Date(doc.uploaded_at).toLocaleDateString() : ''}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
