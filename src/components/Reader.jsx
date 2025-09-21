import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

const Reader = () => {
  const { id } = useParams();
  const [surah, setSurah] = useState(null);
  const [ayat, setAyat] = useState([]);
  const [translate, setTranslate] = useState([]);
  const [audio, setAudio] = useState("");
  const [tafseer, setTafseer] = useState([]);
  const [fontSize, setFontSize] = useState("text-2xl"); // Default Arabic font size

  useEffect(() => {
    // Arabic Surah
    axios.get(`https://api.alquran.cloud/v1/surah/${id}`)
      .then(res => {
        setSurah(res.data.data);
        setAyat(res.data.data.ayahs);
      })
      .catch(err => console.error(err));

    // English Translation
    axios.get(`https://api.alquran.cloud/v1/surah/${id}/en.pickthall`)
      .then(res => setTranslate(res.data.data.ayahs))
      .catch(err => console.error(err));

    // Audio (Quran recitation)
    axios.get(`https://api.alquran.cloud/v1/surah/${id}/ar.alafasy`)
      .then(res => setAudio(res.data.data.ayahs[0].audio)) // ✅ surah ke pehle ayat ka audio
      .catch(err => console.error(err));

    // Tafseer (example API: QuranEnc)
    axios.get(`https://quranenc.com/api/v1/translation/sura/english_saheeh/${id}`)
      .then(res => setTafseer(res.data.result))
      .catch(err => console.error(err));

  }, [id]);

  if (!surah) {
    return <div className="text-center text-xl text-amber-600">Loading...</div>;
  }

  return (
    <div className="p-6">
      {/* Surah Title */}
      <h2 className="text-2xl font-bold mb-6 text-green-800">
        {surah.englishName} ({surah.name})
      </h2>

      {/* Audio Player */}
      {audio && (
        <div className="mb-6">
          <audio controls className="w-full">
            <source src={audio} type="audio/mp3" />
            Your browser does not support the audio element.
          </audio>
        </div>
      )}

      {/* Font Size Controls */}
      <div className="mb-6 flex gap-4">
        <button
          onClick={() => setFontSize("text-xl")}
          className="px-3 py-2 bg-amber-600 text-white rounded"
        >
          A-
        </button>
        <button
          onClick={() => setFontSize("text-2xl")}
          className="px-3 py-2 bg-amber-600 text-white rounded"
        >
          A
        </button>
        <button
          onClick={() => setFontSize("text-4xl")}
          className="px-3 py-2 bg-amber-600 text-white rounded"
        >
          A+
        </button>
      </div>

      {/* Surah Content */}
      {ayat.map((a, i) => (
        <div key={a.number} className="mb-6 p-4 rounded bg-green-900 text-amber-100 shadow">
          {/* Arabic */}
          <p className={`${fontSize} font-[Scheherazade_New] text-right mb-2`}>
            {a.text}
          </p>
          {/* Translation */}
          <p className="text-lg italic text-amber-300">{translate[i]?.text}</p>
          {/* Tafseer */}
          {tafseer[i] && (
            <p className="text-sm text-amber-400 mt-2">
              <b>Tafseer:</b> {tafseer[i].translation}
            </p>
          )}
        </div>
      ))}

      {/* Go Back Home */}
      <Link to='/'>
        <button className="mt-6 px-6 py-3 bg-green-700 text-white font-semibold rounded-xl shadow-md hover:bg-green-800 transition">
          Go back Home
        </button>
      </Link>
    </div>
  );
}

export default Reader;

