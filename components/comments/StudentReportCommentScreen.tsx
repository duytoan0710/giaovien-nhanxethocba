import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ArrowLeftIcon, SparklesIcon } from '../Icons';
import { students_10A1 } from '../../data/attendanceData';
import { type Student } from '../../data/attendanceData';

interface StudentReportCommentScreenProps {
  onBack: () => void;
}

const qualities = [
  "Chăm học, chăm làm", "Tự trọng, tự tin", "Trung thực, kỷ luật", "Yêu thương, quan tâm", "Đoàn kết, hợp tác"
];
const abilities = [
  "Tự chủ và tự học", "Giao tiếp và hợp tác", "Giải quyết vấn đề và sáng tạo", "Năng lực ngôn ngữ", "Năng lực tính toán"
];
const levels = ["Tốt", "Đạt", "Cần cố gắng"];

type Ratings = Record<string, string>;

const StudentReportCommentScreen: React.FC<StudentReportCommentScreenProps> = ({ onBack }) => {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(students_10A1[0]);
  const [ratings, setRatings] = useState<Ratings>({});
  const [comment, setComment] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRatingChange = (criterion: string, level: string) => {
    setRatings(prev => ({ ...prev, [criterion]: level }));
  };
  
  const handleGenerateComment = async () => {
    if (!selectedStudent || Object.keys(ratings).length === 0) {
      setError("Vui lòng chọn học sinh và hoàn thành đánh giá trước khi dùng AI.");
      return;
    }
    setError(null);
    setIsLoading(true);
    setComment("");

    const qualityRatings = qualities.map(q => `- ${q}: ${ratings[q] || 'Chưa đánh giá'}`).join('\n');
    const abilityRatings = abilities.map(a => `- ${a}: ${ratings[a] || 'Chưa đánh giá'}`).join('\n');

    const prompt = `Bạn là một giáo viên chủ nhiệm giàu kinh nghiệm. Dựa vào những đánh giá chi tiết theo Thông tư 22 dưới đây về học sinh ${selectedStudent.name}, hãy viết một đoạn nhận xét chung vào học bạ cho em ấy.
    Yêu cầu:
    - Văn phong sư phạm, mang tính xây dựng, khích lệ.
    - Nhận xét phải cân bằng, vừa nêu bật các ưu điểm, vừa chỉ ra những điểm cần cố gắng một cách nhẹ nhàng.
    - Không dùng gạch đầu dòng, viết thành một đoạn văn hoàn chỉnh, súc tích (khoảng 3-5 câu).
    - Bắt đầu bằng "Em..."
    
    Đây là các đánh giá chi tiết:
    
    I. Về phẩm chất:
    ${qualityRatings}
    
    II. Về năng lực:
    ${abilityRatings}
    
    Hãy tạo đoạn nhận xét chung:`;

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });
      
      const text = response.text;
      if (text) {
        setComment(text);
      } else {
        setError("AI không thể tạo nhận xét. Vui lòng thử lại.");
      }
    } catch (e) {
      console.error(e);
      setError("Đã xảy ra lỗi khi kết nối với AI. Vui lòng kiểm tra API Key và thử lại.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-100 text-slate-800">
      <header className="sticky top-0 z-10 p-4 flex items-center space-x-4 bg-white/80 backdrop-blur-lg border-b border-slate-200">
        <button onClick={onBack} className="text-slate-600 hover:text-slate-900 p-1 rounded-full flex items-center space-x-1">
          <ArrowLeftIcon className="h-5 w-5" />
          <span className="text-sm font-semibold">Quay lại</span>
        </button>
        <div className="text-center flex-grow">
          <h1 className="text-lg font-bold text-slate-800">Viết nhận xét Học bạ</h1>
        </div>
        <div className="w-20"></div>
      </header>

      <main className="flex-grow p-4 space-y-4">
        <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-200/80">
          <label htmlFor="student-select" className="block text-sm font-semibold text-slate-600 mb-1">Chọn học sinh:</label>
          <select
            id="student-select"
            value={selectedStudent?.id || ''}
            onChange={(e) => setSelectedStudent(students_10A1.find(s => s.id === parseInt(e.target.value)) || null)}
            className="w-full p-2 border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {students_10A1.map(student => (
              <option key={student.id} value={student.id}>{student.name}</option>
            ))}
          </select>
        </div>
        
        {selectedStudent && (
          <>
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80">
              <h3 className="text-base font-bold text-indigo-700 mb-3">I. Đánh giá về Phẩm chất</h3>
              <div className="space-y-3">
                {qualities.map(q => (
                  <div key={q}>
                    <p className="text-sm font-semibold text-slate-700 mb-1">{q}</p>
                    <div className="flex space-x-2">
                      {levels.map(l => (
                        <button key={l} onClick={() => handleRatingChange(q, l)} className={`flex-1 py-1 text-xs rounded-md font-semibold transition-colors ${ratings[q] === l ? 'bg-indigo-600 text-white shadow' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`}>
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80">
              <h3 className="text-base font-bold text-teal-700 mb-3">II. Đánh giá về Năng lực</h3>
              <div className="space-y-3">
                {abilities.map(a => (
                  <div key={a}>
                    <p className="text-sm font-semibold text-slate-700 mb-1">{a}</p>
                    <div className="flex space-x-2">
                      {levels.map(l => (
                        <button key={l} onClick={() => handleRatingChange(a, l)} className={`flex-1 py-1 text-xs rounded-md font-semibold transition-colors ${ratings[a] === l ? 'bg-teal-600 text-white shadow' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`}>
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-base font-bold text-slate-800">III. Nhận xét chung</h3>
                    <button onClick={handleGenerateComment} disabled={isLoading} className="flex items-center space-x-2 px-3 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-wait">
                        <SparklesIcon className="h-4 w-4" />
                        <span>{isLoading ? 'Đang tạo...' : 'Gợi ý từ AI'}</span>
                    </button>
                </div>
                {error && <p className="text-xs text-red-600 mb-2">{error}</p>}
                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={6}
                    placeholder={isLoading ? "Trợ lý AI đang soạn nhận xét..." : "Nhận xét chung sẽ xuất hiện ở đây sau khi có gợi ý từ AI, hoặc bạn có thể tự nhập."}
                    className="w-full p-2 border border-slate-300 rounded-md bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </div>
          </>
        )}
      </main>

       <footer className="sticky bottom-0 z-10 p-4 bg-white/80 backdrop-blur-lg border-t border-slate-200">
            <button className="w-full p-3 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors">Lưu nhận xét</button>
        </footer>
    </div>
  );
};

export default StudentReportCommentScreen;
