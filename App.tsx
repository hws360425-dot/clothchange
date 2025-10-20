
import React, { useState, useCallback } from 'react';
import ImageUploader from './components/ImageUploader';
import StyleSelector from './components/StyleSelector';
import MoodSelector from './components/MoodSelector';
import ResultsDisplay from './components/ResultsDisplay';
import { generateStyledImages } from './services/geminiService';
import type { GenerationResult } from './types';
import { moodOptions } from './constants';
import { MagicWandIcon } from './components/icons';

const App: React.FC = () => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [base64Image, setBase64Image] = useState<string | null>(null);
    const [clothingFile, setClothingFile] = useState<File | null>(null);
    const [clothingBase64Image, setClothingBase64Image] = useState<string | null>(null);
    const [selectedStyle, setSelectedStyle] = useState<string>('');
    const [selectedMoods, setSelectedMoods] = useState<string[]>([]);
    
    const [isGenerating, setIsGenerating] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [results, setResults] = useState<GenerationResult[]>([]);

    const handleFileSelect = useCallback((file: File, base64: string) => {
        setSelectedFile(file);
        setBase64Image(base64);
        setResults([]);
        setError(null);
    }, []);

    const handleClothingImageSelect = useCallback((file: File, base64: string) => {
        setClothingFile(file);
        setClothingBase64Image(base64);
    }, []);

    const handleStyleChange = useCallback((style: string) => {
        setSelectedStyle(style);
    }, []);

    const handleMoodChange = useCallback((moods: string[]) => {
        setSelectedMoods(moods);
    }, []);

    const handleGenerate = async () => {
        if (!selectedFile || !base64Image || !selectedStyle) {
            alert('사진을 업로드하고 스타일을 선택해주세요.');
            return;
        }
        if (selectedStyle === 'clothing_upload' && !clothingBase64Image) {
            alert('스타일로 적용할 의상 이미지를 업로드해주세요.');
            return;
        }

        setIsGenerating(true);
        setError(null);
        setResults([]);

        const moodsToGenerate = selectedMoods.length > 0 ? selectedMoods : ['']; // Default empty mood if none selected
        const mimeType = selectedFile.type;

        try {
            const generatedResults = await generateStyledImages(
                base64Image,
                mimeType,
                selectedStyle,
                moodsToGenerate,
                selectedStyle === 'clothing_upload' ? clothingBase64Image : null,
                selectedStyle === 'clothing_upload' ? clothingFile?.type || 'image/jpeg' : null
            );
            setResults(generatedResults);
        } catch (err) {
            console.error('Error during image generation:', err);
            setError('이미지 생성에 실패했습니다. 잠시 후 다시 시도해 주세요.');
        } finally {
            setIsGenerating(false);
        }
    };

    const isButtonDisabled = !selectedFile || !selectedStyle || selectedStyle.length === 0 || isGenerating || (selectedStyle === 'clothing_upload' && !clothingBase64Image);

    return (
        <div className="min-h-screen bg-gray-100 p-4 sm:p-6 md:p-10 lg:p-16">
            <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-6 sm:p-8 space-y-8">
                <header className="text-center">
                    <h1 className="text-3xl font-bold text-gray-800">AI 이미지 스타일 변환기</h1>
                    <p className="mt-2 text-gray-600">당신의 사진을 특별한 아트워크로 바꿔보세요!</p>
                </header>

                <main className="space-y-8">
                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">1. 이미지 업로드</h2>
                        <ImageUploader onFileSelect={handleFileSelect} />
                    </section>
                    
                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">2. 스타일 프리셋 선택</h2>
                        <StyleSelector 
                            onStyleChange={handleStyleChange} 
                            onClothingImageSelect={handleClothingImageSelect} 
                        />
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            3. 무드 키워드 선택 <span className="text-sm text-gray-500 font-normal">(다중 선택 가능)</span>
                        </h2>
                        <MoodSelector 
                            moodOptions={moodOptions}
                            selectedMoods={selectedMoods} 
                            onMoodChange={handleMoodChange}
                        />
                    </section>

                    <button 
                        onClick={handleGenerate}
                        disabled={isButtonDisabled}
                        className="w-full bg-indigo-600 text-white font-bold py-3.5 px-6 rounded-xl transition-colors duration-200 ease-in-out text-base hover:bg-indigo-700 disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center justify-center shadow-md hover:shadow-lg disabled:shadow-none"
                    >
                        <MagicWandIcon className="w-5 h-5 mr-2" />
                        <span>{isGenerating ? '생성 중...' : '스타일 생성'}</span>
                    </button>

                    <section>
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">결과</h2>
                        <ResultsDisplay
                            isGenerating={isGenerating}
                            error={error}
                            results={results}
                        />
                    </section>
                </main>
            </div>
        </div>
    );
};

export default App;
