import { Mic, Video, Sparkles, Calendar, MessageSquareHeart, Stethoscope } from 'lucide-react';

export default function ProjectMockup({ type }) {
  if (type === 'interview') {
    return (
      <div className="w-full bg-white border-2 border-[#181818] rounded-xl overflow-hidden shadow-sm">
        {/* Mini Browser Header */}
        <div className="flex items-center justify-between px-3.5 py-2 border-b border-black/10 bg-[#FAFAFA]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
          </div>
          <div className="flex items-center gap-3 text-[10px] text-[#666666] font-medium">
            <span>Resume Parser</span>
            <span>Voice AI</span>
            <span>FaceMesh</span>
          </div>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#F16B48] text-white">
            Live Session
          </span>
        </div>

        {/* Mockup Canvas */}
        <div className="p-4 sm:p-5 bg-gradient-to-b from-white via-[#F7F8FF] to-[#F3F0FF] text-center">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-black/10 text-[10px] font-medium text-[#555555]">
            <Sparkles className="w-3 h-3 text-[#6366F1]" />
            Gemini 1.5 Flash + Sentence-BERT
          </div>

          <h4 className="mt-2.5 font-sans font-bold text-base sm:text-lg text-[#181818] leading-tight">
            AI Interview Assessment
            <br />
            Voice &amp; Vision Engine
          </h4>

          <p className="mt-1.5 text-[10.5px] text-[#666666] max-w-xs mx-auto">
            Personalized technical questions from resume context with real-time Vosk STT &amp; OpenCV analysis.
          </p>

          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#F16B48] text-white text-[10px] font-medium">
              <Mic className="w-3 h-3" /> Speech Active
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-black/10 text-[#181818] text-[10px] font-medium">
              <Video className="w-3 h-3 text-[#6366F1]" /> FaceMesh 468pts
            </span>
          </div>

          {/* Bottom Metrics Bar matching screenshot */}
          <div className="mt-4 bg-[#6C63FF] text-white rounded-lg py-2 px-3 grid grid-cols-4 gap-2 text-center">
            <div>
              <div className="text-xs font-bold">LLM</div>
              <div className="text-[8.5px] opacity-80">Gemini 1.5</div>
            </div>
            <div>
              <div className="text-xs font-bold">BERT</div>
              <div className="text-[8.5px] opacity-80">Semantic</div>
            </div>
            <div>
              <div className="text-xs font-bold">Vosk</div>
              <div className="text-[8.5px] opacity-80">Voice STT</div>
            </div>
            <div>
              <div className="text-xs font-bold">OpenCV</div>
              <div className="text-[8.5px] opacity-80">MediaPipe</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white border-2 border-[#181818] rounded-xl overflow-hidden shadow-sm">
      {/* Mini Browser Header */}
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-black/10 bg-[#FAFAFA]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
        </div>
        <div className="flex items-center gap-3 text-[10px] text-[#666666] font-medium">
          <span>Doctors</span>
          <span>Appointments</span>
          <span>AI Triage</span>
        </div>
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#169C63] text-white">
          ArogyaConnect
        </span>
      </div>

      {/* Mockup Canvas */}
      <div className="p-4 sm:p-5 bg-gradient-to-b from-white via-[#F4FBF8] to-[#ECFDF5] text-center">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-black/10 text-[10px] font-medium text-[#555555]">
          <Stethoscope className="w-3 h-3 text-[#169C63]" />
          Django + MySQL + AI Chatbot
        </div>

        <h4 className="mt-2.5 font-sans font-bold text-base sm:text-lg text-[#181818] leading-tight">
          Smart Healthcare
          <br />
          Appointment &amp; Chatbot
        </h4>

        <p className="mt-1.5 text-[10.5px] text-[#666666] max-w-xs mx-auto">
          Conversational symptom Q&amp;A seamlessly connected to authenticated doctor booking workflows.
        </p>

        <div className="mt-3 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#169C63] text-white text-[10px] font-medium">
            <Calendar className="w-3 h-3" /> Book Slot
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-black/10 text-[#181818] text-[10px] font-medium">
            <MessageSquareHeart className="w-3 h-3 text-[#D97736]" /> AI Assistant
          </span>
        </div>

        {/* Bottom Stack Bar */}
        <div className="mt-4 bg-[#1F2937] text-white rounded-lg py-2 px-3 grid grid-cols-4 gap-2 text-center">
          <div>
            <div className="text-xs font-bold">Django</div>
            <div className="text-[8.5px] opacity-80">Backend</div>
          </div>
          <div>
            <div className="text-xs font-bold">MySQL</div>
            <div className="text-[8.5px] opacity-80">Database</div>
          </div>
          <div>
            <div className="text-xs font-bold">REST</div>
            <div className="text-[8.5px] opacity-80">CRUD APIs</div>
          </div>
          <div>
            <div className="text-xs font-bold">Chatbot</div>
            <div className="text-[8.5px] opacity-80">AI Triage</div>
          </div>
        </div>
      </div>
    </div>
  );
}
