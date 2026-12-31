import ChatInterface from '@/components/ai-chat/ChatInterface';

export default function AIPersonalityPage() {
  return (
    <div className="bg-gray-50/50 py-4 md:py-6">
      <div className="container-centered">
        <div className="h-[calc(100vh-9.5rem)] min-h-[520px] rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
          <ChatInterface />
        </div>
      </div>
    </div>
  );
}
