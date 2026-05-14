'use client'

import { useState, useEffect, useRef } from 'react'

export default function PhoneGame() {
  // --- ESTADOS DE SISTEMA ---
  const [started, setStarted] = useState(false)
  const [locked, setLocked] = useState(true)
  const [showPasscode, setShowPasscode] = useState(false)
  const [code, setCode] = useState('')
  const [selectedApp, setSelectedApp] = useState(null)
  const [showHintPopup, setShowHintPopup] = useState(false)
  const [showNotification, setShowNotification] = useState(false)
  const [selectedAlbum, setSelectedAlbum] = useState(null)
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null)
  const [starTransition, setStarTransition] = useState(false)
  const [instagramPage, setInstagramPage] = useState('profile')
const [selectedChat, setSelectedChat] = useState(null)
const [showMoreMessagesPopup, setShowMoreMessagesPopup] = useState(false)
const [moreMessagesPassword, setMoreMessagesPassword] = useState('')
const [moreMessagesUnlocked, setMoreMessagesUnlocked] = useState(false)
const [showAccountSwitcher, setShowAccountSwitcher] = useState(false)
const [secretAccountFound, setSecretAccountFound] = useState(false)
const audioRef = useRef(null)
const [progress, setProgress] = useState(0)

const [currentSong, setCurrentSong] = useState('/audio/aindabem.mp3')
const [spotifyPassword, setSpotifyPassword] = useState('')
const [showSpotifyPassword, setShowSpotifyPassword] = useState(false)
const [spotifyUnlocked, setSpotifyUnlocked] = useState(false)
const [spotifyPlaylistOpen, setSpotifyPlaylistOpen] = useState(false)
const [showFinalPasswordPopup, setShowFinalPasswordPopup] = useState(false)
const [finalPassword, setFinalPassword] = useState('')
const [showAllPasswordsPopup, setShowAllPasswordsPopup] = useState(false)
const [allPasswords, setAllPasswords] = useState('')

  // --- ESTADOS DE PROGRESSO ---
  const [stars, setStars] = useState(0)
  const [showStarPopup, setShowStarPopup] = useState(false)

  const PASSWORD = '0405'
  const albums = {
  'Rolo de Câmera': ['foto1.jpg', 'foto2.jpg', 'foto3.jpg', 'foto4.jpg', 'foto5.jpg', 'foto6.jpg', 'foto7.jpg', 'foto8.jpg', 'foto9.jpg', 'foto10.jpg', 'foto11.jpg', 'foto12.jpg'],
  'Favoritos': ['favoritos.jpg', 'favoritos2.jpg', 'favoritos3.jpg', 'favoritos4.jpg', 'favoritos5.jpg', 'favoritos6.jpg', 'favoritos7.jpg', 'favoritos8.jpg', 'favoritos9.jpg', 'favoritos10.jpg'],
  'Estrela': ['estrela.jpg', 'estrela2.jpg', 'estrela3.jpg', 'estrela4.jpg']
  }
  // Lógica de desbloqueio
  const handleNumber = (num) => {
    if (code.length < 4) {
      const newCode = code + num
      setCode(newCode)
      if (newCode === PASSWORD) {
        setTimeout(() => {
          setLocked(false)
          if (stars === 0) {
            setStars(1)
            setShowStarPopup(true)
          }
        }, 300)
      } else if (newCode.length === 4) {
        setTimeout(() => setCode(''), 600)
      }
    }
  }

useEffect(() => {
  if (started && locked && !showPasscode) {

    const timer = setTimeout(() => {
      setShowNotification(true)
    }, 1000)

    return () => clearTimeout(timer)
  }
}, [started, locked, showPasscode])

  // Tela Inicial (Splash Screen)
  
 if (!started) {
  return (
    <div className="h-screen bg-black relative overflow-hidden flex flex-col items-center justify-center gap-8 text-center">

      {/* Fundo estrelado */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(246,229,141,0.10),transparent_22%),radial-gradient(circle_at_80%_18%,rgba(246,229,141,0.08),transparent_18%),radial-gradient(circle_at_18%_82%,rgba(246,229,141,0.07),transparent_16%)]" />

      {/* Estrelinhas */}
      {[
  [12, 18, 5], [25, 72, 7], [40, 30, 4], [67, 20, 6],
  [82, 55, 5], [15, 88, 6], [55, 78, 4], [91, 12, 7],
  [72, 86, 5], [33, 50, 4], [48, 12, 5], [8, 60, 4],
  [88, 74, 6], [62, 42, 4], [20, 35, 5], [76, 33, 7],
  [37, 90, 4], [94, 44, 5], [53, 63, 4], [6, 8, 6]
].map(([left, top, size], i) => (
  <span
    key={i}
    className="absolute text-[#f6e58d] animate-[starTwinkle_3s_ease-in-out_infinite]"
    style={{
      left: `${left}%`,
      top: `${top}%`,
      fontSize: `${size}px`,
      opacity: 0.55,
      animationDelay: `${i * 0.15}s`,
    }}
  >
    ✦
  </span>
))}

      {/* Conteúdo */}
      <div className="relative z-10 flex flex-col items-center gap-8">

        <h1
          className="text-white text-[2rem] font-thin tracking-[0.35em]"
          style={{
            textShadow: '0 0 16px rgba(255,255,255,0.18)'
          }}
        >
          eu amo você.
        </h1>

        <button
          onClick={() => setStarted(true)}
          className="bg-white/95 text-black px-14 py-4 rounded-full font-bold text-[12px] tracking-[0.18em] active:scale-95 transition-all duration-150 shadow-[0_0_30px_rgba(255,255,255,0.12)]"
        >
          INICIAR EXPERIÊNCIA
        </button>

      </div>
    </div>
  )
}

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4 font-sans select-none">
      {/* Moldura do iPhone */}
      <div className="w-[375px] h-[812px] bg-black rounded-[60px] border-[12px] border-zinc-800 relative overflow-hidden shadow-2xl">
        
        <div className="h-full w-full relative">
           {/* Reflexo de vidro */}
  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none z-[5]" />
          
          
          {/* Barra superior iPhone */}
<div className="absolute top-0 left-0 right-0 h-12 z-[900] px-7 pt-3 flex items-center justify-between text-white pointer-events-none">
  <div className="flex items-center gap-1">
    <span className="text-[18px] font-semibold tracking-tight">14:19</span>
  </div>

  <div className="absolute left-1/2 top-3 -translate-x-1/2 w-[110px] h-[34px] bg-black/90 backdrop-blur-2xl rounded-full border border-white/5 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">
    <div className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-zinc-950 border border-zinc-800">
      <div className="absolute inset-[4px] rounded-full bg-blue-900/70" />
      
    </div>
    {selectedApp === 'Câmera' && (
  <div className="absolute right-9 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.9)] animate-pulse" />
)}
  </div>

  <div className="flex items-center gap-2">

    <div className="relative w-8 h-[18px] rounded-[5px] bg-white text-black flex items-center justify-center text-[12px] font-black">
      84
      <div className="absolute -right-[3px] top-1/2 -translate-y-1/2 w-[3px] h-[8px] bg-white rounded-r-sm" />
    </div>
  </div>
</div>
          {locked ? (
            /* --- TELA DE BLOQUEIO PERSONALIZADA --- */
            <div
             className="h-full relative bg-cover bg-center animate-[unlockScreen_0.9s_cubic-bezier(0.22,1,0.36,1)]"
              style={{ backgroundImage: "url('/wallpapers/lockscreen.jpg')" }}
            >
              <div className="absolute inset-0 bg-black/15" />

              <div className="relative z-10 h-full flex flex-col items-center pt-14">
                {/* Data e Widgets Superiores */}
                <div className="flex items-center gap-1.5 text-white text-[13px] mb-1">
                  <span>Sex, 5</span>
                  <span className="text-[10px]">✨</span>
                  <span className="text-xs">°</span>
                  <span className="text-[10px]">★</span>
                </div>

                {/* Relógio Rosa */}
                <h1 className="text-white text-[86px] font-bold leading-none tracking-tight drop-shadow-md">
                  14:19
                </h1>

                {/* Widgets centrais */}
                <div className="flex gap-6 mt-4 px-10 w-full justify-center">
                  <div className="flex flex-col items-start text-white/90 leading-tight">
                    <div className="flex items-center gap-1">
                      <span className="text-sm">✨</span>
                      <span className="font-bold text-sm">26°</span>
                    </div>
                    <span className="text-[10px] font-medium">Céu Limpo</span>
                  </div>

                  <div className="w-10 h-10 rounded-full border-[3px] border-white/20 flex items-center justify-center relative">
                    <div className="w-full h-full rounded-full border-[3px] border-white/70 absolute inset-0 border-t-transparent -rotate-45" />
                    <span className="text-[10px]">📱</span>
          
                  </div>
                </div>
{showNotification && !showPasscode && (
  <div className="mt-6 mx-5 w-[88%] bg-black/35 backdrop-blur-3xl rounded-[1.5rem] p-4 border border-white/10 shadow-2xl transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] animate-[notificationFloat_1s_forwards]">
    <div className="flex items-center gap-3">
     <div className="w-9 h-9 rounded-xl overflow-hidden">
  <img 
    src="/icons/instagram.png"
    className="w-full h-full object-cover"
    alt="Instagram"
  />
      </div>

      <div className="flex-1 text-left">
        <div className="flex justify-between items-center">
          <p className="text-white text-[12px] font-bold">
            Sirius.✯
          </p>
          <span className="text-white/50 text-[10px]">
            agora
          </span>
        </div>

        <p className="text-white/80 text-[12px] mt-0.5 truncate">
          Notificação.
        </p>
      </div>
    </div>
  </div>
)}
                {/* Player de Música */}
                {!showPasscode && (
                  <div className="mt-auto mb-24 mx-5 w-[88%] backdrop-blur-2xl bg-white/5 rounded-[2.2rem] p-4 border border-white/10 shadow-2xl">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 bg-zinc-800 rounded-lg overflow-hidden">
                       <img src="/gallery/musica_fundo.jpg" className="w-full h-full object-cover" alt="Capa do álbum" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-white text-[13px] font-bold truncate text-left">
  A Útilma Noite
</h3>

<p className="text-zinc-400 text-[11px] font-medium mt-0.5 text-left">
  Jão
</p>
                        <p className="text-zinc-400 text-[11px] font-medium mt-0.5 text-left"></p>
                      </div>
                    </div>
                    <div className="mt-4 px-1 text-left">
                      <div className="h-1 w-full bg-white/15 rounded-full"><div className="h-full w-[38%] bg-white/70 rounded-full" /></div>
                      <div className="flex justify-between text-[9px] text-zinc-500 mt-1.5 font-bold"><span>1:36</span><span>-3:11</span></div>
                    </div>
                  </div>
                )}

                {/* Botões Inferiores */}
                {!showPasscode && (
                  <div className="absolute bottom-10 w-full px-10 flex justify-between items-center">
                    <div className="w-12 h-12 rounded-full bg-black/25 flex items-center justify-center border border-white/5">🔦</div>
                    <button onClick={() => setShowPasscode(true)} className="flex flex-col items-center gap-1.5">
                       <span className="text-[9px] font-black tracking-[0.2em] text-white/50 uppercase">
  Toque para abrir
</span>
                       <div className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" />
                    </button>
                    <div className="w-12 h-12 rounded-full bg-black/25 flex items-center justify-center border border-white/5">📷</div>
                  </div>
                )}

                {/* Teclado da Senha */}
                {showPasscode && (
                  <div className="absolute inset-0 bg-black/30 backdrop-blur-2xl z-[100] flex flex-col items-center justify-center">
                     <p className="text-white text-lg font-semibold mb-8 text-center">Digite a Senha</p>
                     <div className="flex gap-4 mb-12 justify-center">
                       {[0, 1, 2, 3].map((i) => (
                         <div key={i} className={`w-3 h-3 rounded-full border border-white/50 ${code.length > i ? 'bg-white' : ''}`} />
                       ))}
                     </div>
                     <div className="grid grid-cols-3 gap-5 px-10">
                       {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map((n, i) => (
                         <button 
                            key={i} 
                            onClick={() => n === '⌫' ? setCode(code.slice(0, -1)) : n !== '' && handleNumber(n.toString())} 
                            className="w-16 h-16 rounded-full bg-white/10 text-white text-2xl active:bg-white/30 transition"
                          >
                            {n}
                          </button>
                       ))}
                     </div>
                     <div className="mt-10 flex gap-10">
  <button 
    onClick={() => {
      setShowPasscode(false)
      setCode('')
    }} 
    className="text-white/80"
  >
    Cancelar
  </button>

  <button 
    onClick={() => setShowHintPopup(true)}
    className="text-white/80 font-semibold"
  >
    Dica
  </button>
</div>
                  </div>
                )}
              </div>
            </div>
) : (
            /* --- TELA HOME REVISADA --- */
            <div 
             className="h-full bg-cover bg-center flex flex-col relative overflow-hidden animate-[homeUnlock_1s_cubic-bezier(0.22,1,0.36,1)]" 
              style={{ backgroundImage: "url('/wallpapers/lockscreen.jpg')" }}
            >
              {/* Grade de Aplicativos com Scroll Invisível */}
              <div className="grid grid-cols-4 gap-x-4 gap-y-6 mt-14 px-5 overflow-y-auto max-h-[610px] pb-24 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {[
                  { id: 'Galeria', color: 'bg-white', icon: 'gallery' },
                  { id: 'Mensagens', color: 'bg-[#22c55e]', icon: 'messages' },
                  { id: 'Notas', color: 'bg-[#fcd34d]', icon: 'notes' },
                  { id: 'Ajustes', color: 'bg-[#94a3b8]', icon: 'settings' },
                  { id: 'Câmera', color: 'bg-zinc-700', icon: 'camera' },
                  { id: 'Contatos', color: 'bg-[#9ca3af]', icon: 'contatos' },
                  { id: 'Tempo', color: 'bg-[#3b82f6]', icon: 'weather' },
                  { id: 'FaceTime', color: 'bg-[#22c55e]', icon: 'facetime' },
                  { id: 'Lembretes', color: 'bg-white', icon: 'reminders' },
                 { id: 'Carteira', color: 'bg-zinc-800', icon: 'wallet' },
                  { id: 'Instagram', color: 'bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]', icon: 'instagram' },
                  { id: 'YouTube', color: 'bg-white', icon: 'youtube' },
                 { id: 'X', color: 'bg-zinc-800', icon: 'x' },
                  { id: 'App Store', color: 'bg-[#007aff]', icon: 'appstore' },
                  { id: 'Mapas', color: 'bg-white', icon: 'maps' },
                  { id: 'Spotify', color: 'bg-[#1ed760]', icon: 'spotify' },
                  { id: 'Twitch', color: 'bg-[#9146ff]', icon: 'twitch' },
                  { id: 'PS App', color: 'bg-[#003087]', icon: 'psapp' },
                  { id: 'Discord', color: 'bg-indigo-500', icon: 'discord' },
                  { id: 'Minecraft', color: 'bg-[#5b8731]', icon: 'minecraft' },
{ id: 'The Room', color: 'bg-zinc-900', icon: 'theroom' },
{ id: 'Roblox', color: 'bg-zinc-800', icon: 'roblox' },
                ].map((app) => (
                  <button 
                    key={app.id} 
                    onClick={() => {
  setSelectedApp(app.id)

  if (app.id === 'Spotify') {
    setCurrentSong('/audio/ainda-bem.mp3')

    setTimeout(() => {
      audioRef.current?.load()
      audioRef.current.volume = 0.05
audioRef.current?.play()
    }, 100)
  } else {
    audioRef.current?.pause()
  }
}}
                    className="flex flex-col items-center gap-1 active:scale-90 transition-all duration-150"
                  >
                    <div className={`w-[58px] h-[58px] rounded-[1.2rem] ${app.color} shadow-lg flex items-center justify-center overflow-hidden`}>
                      <img 
                        src={`/icons/${app.icon}.png`} 
                        className="w-full h-full object-cover"
                        alt="" 
                        onError={(e) => { e.target.style.display = 'none'; }} 
                      />
                    </div>
                    <span className="text-[10px] text-white font-medium drop-shadow-md truncate w-full text-center">{app.id}</span>
                  </button>
                ))}
              </div>

              {/* Dock Inferior Fixo */}
              <div className="absolute bottom-6 left-4 right-4 h-20 bg-white/10 backdrop-blur-2xl backdrop-blur-2xl rounded-[2.5rem] flex items-center justify-around px-2 border border-white/10 shadow-xl z-20">
                <div className="w-14 h-14 rounded-[1.1rem] bg-[#22c55e] flex items-center justify-center shadow-lg"><img src="/icons/phone.png" className="w-9 h-9" alt="" /></div>
                <button
  onClick={() => setSelectedApp('Safari')}
  className="w-14 h-14 rounded-[1.1rem] bg-white flex items-center justify-center shadow-lg active:scale-90 transition-all duration-150"
>
  <img src="/icons/safari.png" className="w-10 h-10" alt="" />
</button>
                <div className="w-14 h-14 rounded-[1.1rem] bg-[#3b82f6] flex items-center justify-center shadow-lg"><img src="/icons/mail.png" className="w-9 h-9" alt="" /></div>
                <div className="w-14 h-14 rounded-[1.1rem] bg-[#fa2d3f] flex items-center justify-center shadow-lg"><img src="/icons/music.png" className="w-9 h-9" alt="" /></div>
              </div>

             {/* Camada do App Aberto */}
{selectedApp && (
  <div className="absolute inset-0 z-[100] animate-in slide-in-from-bottom duration-500 rounded-[45px] overflow-hidden">
    <div className="flex flex-col h-full bg-zinc-50">

      <div className="flex-1 overflow-hidden">
      {selectedApp === 'Galeria' ? (
  <div className="h-full text-white overflow-hidden relative">
    {/* Fundo opaco estilo iPhone */}
    <div
      className="absolute inset-0 bg-cover bg-center scale-110 blur-2xl opacity-60"
      style={{ backgroundImage: "url('/wallpapers/lockscreen.jpg')" }}
    />
    <div className="absolute inset-0 bg-black/45 backdrop-blur-xl" />
    {starTransition && (
  <div className="absolute inset-0 z-[500] bg-black/40 backdrop-blur-2xl flex items-center justify-center px-8 animate-[popupFade_0.45s_cubic-bezier(0.22,1,0.36,1)]">
    
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(246,229,141,0.45),transparent_45%)] animate-[goldPulse_900ms_ease-in-out_forwards]" />

    <div className="absolute top-1/2 left-[-30%] w-[160%] h-[3px] bg-[#f6e58d] shadow-[0_0_45px_rgba(246,229,141,0.9)] animate-[goldLine_900ms_ease-in-out_forwards]" />

    {[...Array(35)].map((_, i) => (
      <span
        key={i}
        className="absolute text-[#f6e58d] animate-[goldParticle_900ms_ease-out_forwards]"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          fontSize: `${Math.random() * 10 + 7}px`,
          animationDelay: `${Math.random() * 0.3}s`,
        }}
      >
        ✦
      </span>
    ))}

  </div>
)}

    {/* Conteúdo */}
    <div className="relative z-10 h-full flex flex-col">
      {selectedAlbum ? (

  <div className="h-full text-white overflow-hidden relative">

    {/* Fundo */}
    <div
      className="absolute inset-0 bg-cover bg-center scale-110 blur-2xl opacity-60"
      style={{ backgroundImage: "url('/wallpapers/lockscreen.jpg')" }}
    />

    <div className="absolute inset-0 bg-black/45 backdrop-blur-xl" />

    {/* Conteúdo */}
    <div className="relative z-10 h-full flex flex-col">

      <div className="px-5 pt-16 pb-4 border-b border-white/10">

        <button
          onClick={() => setSelectedAlbum(null)}
          className="text-blue-400 text-sm font-semibold mb-6"
        >
          ‹ Álbuns
        </button>

        <h1 className="text-4xl font-bold">
          {selectedAlbum}
        </h1>

        <p className="text-white/45 text-sm mt-1">
          {albums[selectedAlbum].length} fotos
        </p>

      </div>

      <div className="flex-1 overflow-y-auto px-3 pt-4 pb-28 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
{selectedPhoto && selectedPhotoIndex !== null && (
  <div className="absolute inset-0 z-[300] overflow-hidden animate-in fade-in duration-300">

    <div
      className="absolute inset-0 bg-cover bg-center scale-125 blur-3xl opacity-40"
      style={{ backgroundImage: `url('/gallery/${selectedPhoto}')` }}
    />

    <div className="absolute inset-0 bg-black/55 backdrop-blur-2xl" />

    <div className="relative z-10 h-full flex flex-col">
      {selectedAlbum === 'Estrela' && (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-[5]">

    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(246,229,141,0.18),transparent_55%)]" />

    {[...Array(28)].map((_, i) => (
      <span
        key={i}
        className="absolute text-[#f6e58d] animate-[starTwinkle_2.8s_ease-in-out_infinite]"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          fontSize: `${Math.random() * 10 + 8}px`,
          animationDelay: `${Math.random() * 2}s`,
        }}
      >
        ✦
      </span>
    ))}

  </div>
)}

      {/* Topo */}
     <div className="absolute top-14 left-5 right-5 flex justify-between items-center z-20">
        
        <button
          onClick={() => {
            setSelectedPhoto(null)
            setSelectedPhotoIndex(null)
          }}
          className="text-white text-[14px] font-semibold"
        >
          Fechar
        </button>

        <p className="text-white/80 text-[14px] font-medium">
          {selectedPhotoIndex + 1} de {albums[selectedAlbum].length}
        </p>

        <button className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center">
          ⋯
        </button>

      </div>

      {/* Foto */}
      <div className="flex-1 flex items-center justify-center px-10">

        <img
          src={`/gallery/${selectedPhoto}`}
         className={`max-w-full max-h-[65%] object-contain rounded-2xl shadow-2xl animate-[photoOpen_450ms_cubic-bezier(0.22,1,0.36,1)_forwards] ${
  selectedAlbum === 'Estrela'
    ? 'border border-[#f6e58d]/70 shadow-[0_0_35px_rgba(246,229,141,0.35)]'
    : ''
}`}
          alt=""
        />

      </div>

      {/* Seta esquerda */}
      <button
        onClick={() => {
          const prevIndex =
            selectedPhotoIndex === 0
              ? albums[selectedAlbum].length - 1
              : selectedPhotoIndex - 1

          setSelectedPhotoIndex(prevIndex)
          setSelectedPhoto(albums[selectedAlbum][prevIndex])
        }}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-black text-3xl flex items-center justify-center active:scale-90 transition"
      >
        ‹
      </button>

      {/* Seta direita */}
      <button
        onClick={() => {
          const nextIndex =
            selectedPhotoIndex === albums[selectedAlbum].length - 1
              ? 0
              : selectedPhotoIndex + 1

          setSelectedPhotoIndex(nextIndex)
          setSelectedPhoto(albums[selectedAlbum][nextIndex])
        }}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-black text-3xl flex items-center justify-center active:scale-90 transition"
      >
        ›
      </button>

      {/* Bottom bar */}
      <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center">

  {/* Compartilhar */}
  <button className="w-16 h-16 rounded-full bg-black/30 backdrop-blur-2xl border border-white/10 flex items-center justify-center active:scale-90 transition shadow-2xl">

    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.8}
      stroke="white"
      className="w-7 h-7"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2"
      />
    </svg>

  </button>

  {/* Favoritos */}
  <button className="w-16 h-16 rounded-full bg-black/30 backdrop-blur-2xl border border-white/10 flex items-center justify-center active:scale-90 transition shadow-2xl">

    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.8}
      stroke="white"
      className="w-7 h-7"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 8.25c0-2.485-2.015-4.5-4.5-4.5-1.74 0-3.247.99-4 2.437-.753-1.446-2.26-2.437-4-2.437-2.485 0-4.5 2.015-4.5 4.5 0 7.22 8.5 11.25 8.5 11.25s8.5-4.03 8.5-11.25z"
      />
    </svg>

  </button>

</div>

    </div>
  </div>
)}
        <div className="grid grid-cols-3 gap-[3px]">

          {albums[selectedAlbum].map((photo, index) => (

            <button
  key={index}
  onClick={() => {
  setSelectedPhoto(photo)
  setSelectedPhotoIndex(index)
}}
  className="aspect-square overflow-hidden bg-zinc-700 active:scale-95 transition"
>
              <img
                src={`/gallery/${photo}`}
                className="w-full h-full object-cover"
                alt=""
              />
            </button>

          ))}

        </div>
      </div>
    </div>
  </div>

) : (
 <>
      
      <div className="px-5 pt-14 pb-4 border-b border-white/10">
    <div className="flex justify-end">
  <button
    onClick={() => setSelectedApp(null)}
    className="w-10 h-10 rounded-full bg-black/30 backdrop-blur-2xl backdrop-blur-xl border border-white/10 text-white text-2xl flex items-center justify-center active:scale-90 transition"
  >
    ✕
  </button>
</div>

        <h1 className="text-4xl font-bold mt-8">Álbuns</h1>
      </div>

      <div className="flex-1 overflow-hidden px-5 pt-6 pb-28">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8">

          {/* Rolo de Câmera */}
          <button 
  onClick={() => setSelectedAlbum('Rolo de Câmera')}
  className="text-left active:scale-95 transition"
>
            <div className="aspect-square rounded-[1.7rem] overflow-hidden bg-zinc-700 shadow-xl">
              <div className="grid grid-cols-2 w-full h-full">
                {['foto1.jpg', 'foto2.jpg', 'foto3.jpg', 'foto4.jpg'].map((photo, index) => (
                  <img
                    key={index}
                    src={`/gallery/${photo}`}
                    className="w-full h-full object-cover"
                    alt=""
                  />
                ))}
              </div>
            </div>
            <p className="text-[17px] font-semibold mt-2">Rolo de Câmera</p>
            <p className="text-white/45 text-sm">12</p>
          </button>

          {/* Favoritos */}
         <button 
  onClick={() => setSelectedAlbum('Favoritos')}
  className="text-left active:scale-95 transition"
>
            <div className="aspect-square rounded-[1.7rem] overflow-hidden bg-zinc-700 shadow-xl relative">
              <img
                src="/gallery/favoritos.jpg"
                className="w-full h-full object-cover"
                alt=""
              />
              <span className="absolute top-3 right-3 text-2xl drop-shadow">♥</span>
            </div>
            <p className="text-[17px] font-semibold mt-2">Favoritos</p>
            <p className="text-white/45 text-sm">10</p>
          </button>

          {/* Estrela */}
          <button 
  onClick={() => {
  setStarTransition(true)

  setTimeout(() => {
    setSelectedAlbum('Estrela')
    setStarTransition(false)
  }, 900)
}}
  className="text-left active:scale-95 transition"
>
           <div className="relative aspect-square rounded-[1.7rem] overflow-hidden bg-zinc-900 shadow-2xl border border-[#f6e58d]/30">

  {/* Glow */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(246,229,141,0.22),transparent_70%)]" />

  {/* Estrelas */}
  <div className="absolute inset-0 overflow-hidden">

    {[...Array(14)].map((_, i) => (
      <span
        key={i}
        className="absolute text-[#f6e58d] animate-[albumStar_3s_ease-in-out_infinite]"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          fontSize: `${Math.random() * 8 + 6}px`,
          animationDelay: `${Math.random() * 3}s`,
        }}
      >
        ✦
      </span>
    ))}

  </div>

  {/* Imagem */}
  <img
    src="/gallery/estrela.jpg"
    className="w-full h-full object-cover opacity-90"
    alt=""
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/15" />

</div>
              
          
           <p className="text-[17px] font-semibold mt-2 text-[#f6e58d] drop-shadow">
  Estrela ✶
</p>
            <p className="text-white/45 text-sm">4</p>
          </button>

        </div>
      </div>

    {/* Barra inferior da Galeria */}
<div className="absolute bottom-0 left-0 right-0 h-24 bg-black/30 backdrop-blur-2xl border-t border-white/10 flex justify-around items-center text-[11px]">
  <div className="flex flex-col items-center text-white/55">
    <span className="text-2xl">▧</span>
    <span>Fototeca</span>
  </div>

  <div className="flex flex-col items-center text-blue-400">
    <span className="text-2xl">▣</span>
    <span>Álbuns</span>
  </div>

  <div className="flex flex-col items-center text-white/55">
    <span className="text-2xl">⌕</span>
    <span>Buscar</span>
  </div>
</div>
<div className="h-16 border-t border-white/10 flex justify-around items-center">

  <span className="text-3xl">⌂</span>

  <span className="text-3xl">⌕</span>

  <span className="text-3xl">＋</span>

  <button
    onClick={() => setInstagramPage('direct')}
    className="text-3xl active:scale-90 transition"
  >
    ✈
  </button>

  <img
    src="/profiles/instagram-profile.jpg"
    className="w-7 h-7 rounded-full object-cover border border-white/20"
    alt=""
  />

</div>
  </>
)}
  </div>
  
</div>
) : selectedApp === 'Câmera' ? (
  <div className="h-full bg-black text-white relative overflow-hidden">

    {/* Área da câmera */}
    <div className="absolute top-14 left-0 right-0 bottom-[210px] overflow-hidden bg-black">
      <img
        src="/gallery/selfie-camera.jpg"
        className="w-full h-full object-cover"
        alt=""
      />

      {/* Grade */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/3 top-0 bottom-0 w-[1px] bg-white/35" />
        <div className="absolute left-2/3 top-0 bottom-0 w-[1px] bg-white/35" />
        <div className="absolute top-1/3 left-0 right-0 h-[1px] bg-white/35" />
        <div className="absolute top-2/3 left-0 right-0 h-[1px] bg-white/35" />
      </div>

      {/* Zoom */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-black/35 backdrop-blur-xl rounded-full px-4 py-2">
        <span className="text-white/70 text-sm">.5</span>
        <span className="w-12 h-12 rounded-full bg-black/45 flex items-center justify-center text-yellow-300 font-bold">
          1×
        </span>
        <span className="text-white/70 text-sm">2</span>
        <span className="text-white/70 text-sm">3</span>
      </div>
    </div>

    {/* Topo */}
    <div className="absolute top-14 left-0 right-0 h-20 bg-black flex items-center justify-between px-6 z-20">
      <button
        onClick={() => setSelectedApp(null)}
        className="w-10 h-10 rounded-full border border-white/60 flex items-center justify-center text-2xl active:scale-90 transition"
      >
        ✕
      </button>

      <button className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center text-2xl">
        ⌃
      </button>

      <button className="w-10 h-10 rounded-full border border-white/60 flex items-center justify-center text-xl">
        ◎
      </button>
    </div>

    {/* Parte inferior */}
    <div className="absolute bottom-0 left-0 right-0 h-[210px] bg-black z-20">

      {/* Modos */}
      <div className="flex justify-center gap-7 pt-6 text-sm font-semibold tracking-wide">
        <span className="text-white/70">CINEMA</span>
        <span className="text-white/70">VÍDEO</span>
        <span className="text-yellow-300">FOTO</span>
        <span className="text-white/70">RETRATO</span>
      </div>

      {/* Botões */}
      <div className="absolute left-0 right-0 bottom-12 flex items-center justify-around px-8">

        {/* Miniatura */}
        <div className="w-14 h-14 rounded-lg overflow-hidden border border-white/20">
          <img
            src="/gallery/selfie-camera.jpg"
            className="w-full h-full object-cover"
            alt=""
          />
        </div>

        {/* Botão tirar foto */}
        <button className="w-20 h-20 rounded-full bg-white border-[6px] border-black outline outline-4 outline-white active:scale-95 transition-all duration-150 shadow-2xl" />

        {/* Virar câmera */}
        <button className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-3xl active:scale-90 transition">
          🗘
        </button>
      </div>
    </div>
    </div>
    ) : selectedApp === 'Safari' ? (
  <div className="h-full bg-[#07090b] text-white relative overflow-hidden px-5 pt-16 pb-24">

    {/* Fechar */}
    <button
      onClick={() => setSelectedApp(null)}
      className="absolute top-14 right-5 z-30 w-9 h-9 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 text-white text-2xl flex items-center justify-center active:scale-90 transition"
    >
      ✕
    </button>

    {/* Fundo glow */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(255,255,255,0.10),transparent_35%),radial-gradient(circle_at_50%_45%,rgba(246,229,141,0.04),transparent_45%)] pointer-events-none" />

    <div className="relative z-10">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-[1.7rem] font-bold tracking-tight">Buscas Recentes</h1>
        <span className="text-white/35 text-[15px] font-medium">Limpar Tudo</span>
      </div>

      <div className="space-y-3">
        {[
          'Michael movie',
          'Jaafar Jackson',
          '████████████████',
          'RE 4 PS5',
          'RE Requiem preço',
          'Yoongi do BTS',
          'Alianças de estrela',
          'Família de coelhos mini',
          'Djavan',
          'Deliver de comida japonesa',
          'Médico do sono',
          'Life is strange',
          'Until Dawn avaliações',
        ].map((search, index) => {
          const special = search === '████████████████'

          return (
            <button
              key={index}
              onClick={() => {
                if (special) {
                  setShowFinalPasswordPopup(true)
                }
              }}
              className={`relative w-full h-[50px] rounded-[18px] flex items-center gap-4 px-4 text-left active:scale-[0.98] transition-all duration-150 ${
                special
                  ? 'bg-[#1a1406]/80 border border-[#f6e58d] shadow-[0_0_28px_rgba(246,229,141,0.25)]'
                  : 'bg-white/[0.06] border border-white/[0.03]'
              }`}
            >
              

              <span className="text-[20px] opacity-80">⌕</span>

              <span className={`flex-1 text-[15px] ${
  special
  ? 'blur-[2px] text-[#f6e58d]/90 drop-shadow-[0_0_10px_rgba(246,229,141,0.45)]'
  : ''
}`}>
                {search}
              </span>

              <span className="text-white/35 text-[16px]">↙</span>
            </button>
          )
        })}
      </div>
    </div>
{showFinalPasswordPopup && (
  <div className="absolute inset-0 z-[500] bg-black/50 backdrop-blur-2xl flex items-center justify-center px-8">
    <div className="w-full bg-zinc-950 border border-white/10 rounded-[2rem] p-6 text-center shadow-2xl animate-[popupCard_0.55s_cubic-bezier(0.22,1,0.36,1)]">
      <div className="text-4xl mb-3 text-[#f6e58d]">✦</div>

      <h2 className="text-white text-xl font-bold">
        Última estrela
      </h2>

      <div className="mt-2 space-y-2">

  <p className="text-white/45 text-sm">
    Digite a senha para resgatar a última estrela.
  </p>

  <p className="text-[#f6e58d]/80 text-[12px] italic">
    Dica: O que é leet speak?
  </p>

</div>

      <input
        value={finalPassword}
        onChange={(e) => setFinalPassword(e.target.value)}
        placeholder="Digite a senha"
        className="mt-5 w-full rounded-2xl bg-white/10 border border-white/10 px-4 py-3 text-white text-center outline-none uppercase"
      />
<button
  onClick={() => {
    setShowFinalPasswordPopup(false)
    setFinalPassword('')
  }}
  className="mt-4 w-full rounded-2xl bg-white/10 border border-white/10 py-3 text-white font-semibold active:scale-95 transition"
>
  Voltar
</button>
      <button
        onClick={() => {
          if (finalPassword.toLowerCase().trim() === 'iaos') {
            setStars(5)
            setShowFinalPasswordPopup(false)
            setFinalPassword('')
            setShowAllPasswordsPopup(true)
          }
        }}
        className="mt-3 w-full rounded-2xl bg-[#f6e58d] py-3 text-black font-bold active:scale-95 transition"
      >
        Desbloquear
      </button>
    </div>
  </div>
)}

{showAllPasswordsPopup && (
  <div className="absolute inset-0 z-[600] bg-black/50 backdrop-blur-2xl flex items-center justify-center px-8">
    <div className="w-full bg-zinc-950 border border-white/10 rounded-[2rem] p-6 text-center shadow-2xl animate-[popupCard_0.55s_cubic-bezier(0.22,1,0.36,1)]">
      <div className="text-4xl mb-3">👀</div>

      <h2 className="text-white text-xl font-bold">
        Opa...
      </h2>

      <p className="text-white/45 text-sm mt-2">
        E se você estiver me enganando? Ainda não, bobinho. Digite todas as senhas que você encontrou, separadas por vírgula.
      </p>

      <input
        value={allPasswords}
        onChange={(e) => setAllPasswords(e.target.value)}
        placeholder="Ex: senha1, senha2, senha3"
        className="mt-5 w-full rounded-2xl bg-white/10 border border-white/10 px-4 py-3 text-white text-center outline-none"
      />

    
        <div className="mt-4 flex flex-col gap-3">

  <button
    onClick={() => {
      setShowAllPasswordsPopup(false)
      setAllPasswords('')
    }}
    className="w-full rounded-2xl bg-white/10 border border-white/10 py-3 text-white font-semibold active:scale-95 transition"
  >
    Voltar
  </button>

  <button
    onClick={() => {
      const typed = allPasswords
        .toLowerCase()
        .split(',')
        .map((p) => p.trim())

      const correct = ['0405', 'estrela', 'sant', 'iaos']

      const allCorrect = correct.every((pass) =>
        typed.includes(pass)
      )

      if (allCorrect) {
        window.open('https://santkielbachneri.carrd.co', '_blank')
      }
    }}
    className="w-full rounded-2xl bg-white text-black py-3 font-bold active:scale-95 transition"
  >
    Finalizar
  </button>

</div>
    </div>
  </div>
)}
    {/* Barra de busca inferior */}
    <div className="absolute bottom-8 left-5 right-5 z-20 flex items-center gap-3">
      <div className="flex-1 h-14 rounded-full bg-white/10 backdrop-blur-2xl border border-white/15 flex items-center px-5">
        <span className="text-white/40 text-[15px] flex-1">Buscar ou digitar site</span>
        <span className="text-[18px] text-white/80">♬</span>
      </div>

      <button
        onClick={() => setSelectedApp(null)}
        className="w-16 h-14 rounded-full bg-white/10 backdrop-blur-2xl border border-white/10 text-white text-3xl flex items-center justify-center active:scale-90 transition"
      >
        ×
      </button>
    </div>
  </div>
  
) : selectedApp === 'Spotify' ? (
  <div className="h-full bg-[#0b0b0b] text-white flex flex-col overflow-hidden relative px-5 pt-14">

    {/* Topo */}
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <img
          src="/gallery/spotprof.jpg"
          className="w-12 h-12 rounded-full object-cover"
          alt=""
        />
        <h1 className="text-[1.6rem] leading-none font-black">Sua Biblioteca</h1>
      </div>

      <div className="flex items-center gap-6 text-4xl">
        <span>⌕</span>
        <button
  onClick={() => {
    setSelectedApp(null)
    audioRef.current?.pause()
    audioRef.current.currentTime = 0
  }}
>
  ＋
</button>
      </div>
      
    </div>

    {/* Filtros */}

    {/* Recente */}
    <div className="flex justify-between items-center mt-8 mb-5">
      <p className="text-xl">↕ Recente</p>
      <span className="text-3xl">▦</span>
    </div>

    {/* Lista */}
    <div className="flex-1 overflow-y-auto pb-36 [&::-webkit-scrollbar]:hidden">
      {[
        { title: 'Músicas Curtidas', desc: 'Playlist ᯤ 128 músicas', img: '/icons/musicas-curtidas.png', heart: true },
        { title: '⭐', desc: '', img: '/gallery/estrelaplaylist.jpg', locked: true },
        { title: 'Michael Jackson', desc: 'Artista', img: '/gallery/michaeljackson.jpg' },
        { title: 'This Is BTS.', desc: 'Playlist ᯤ Spotify', img: '/gallery/brs.jpg' },
        { title: 'No Repeat', desc: 'Playlist ᯤ Spotify - Feito para você', img: '/gallery/norep.jpg' },
      ].map((playlist, index) => (
        <button
          key={index}
         onClick={() => {
  if (playlist.locked && !spotifyUnlocked) {
    setShowSpotifyPassword(true)
  }

  if (playlist.locked && spotifyUnlocked) {
    setSpotifyPlaylistOpen(true)
  }
}}
          className="w-full flex items-center gap-4 mb-4 text-left active:scale-[0.98] transition"
        >
          <div className="relative w-[62px] h-[62px] rounded-lg overflow-hidden bg-zinc-800 shrink-0">
            <img
              src={playlist.img}
              className={`w-full h-full object-cover ${
  playlist.locked && !spotifyUnlocked
    ? 'blur-md scale-110 opacity-60'
    : ''
}`}
            />

            {playlist.heart && (
              <div className="absolute inset-0 flex items-center justify-center text-4xl">
                ♥
              </div>
            )}

           
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-bold text-xl truncate">{playlist.title}</p>
            <p className="text-white/45 text-base truncate">{playlist.desc}</p>
          </div>

          <span className="text-white/45 text-2xl">•••</span>
        </button>
      ))}
    </div>

    {/* Player */}
    <div className="absolute bottom-16 left-3 right-3 h-16 rounded-2xl bg-[#8b004b]/80 backdrop-blur-2xl border border-white/10 flex items-center gap-3 px-3 shadow-2xl">
      <img
        src="/gallery/marisamonte.jpg"
        className="w-11 h-11 rounded-md object-cover"
        alt=""
      />

      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm truncate">Ainda bem</p>
        <p className="text-[#1ed760] text-xs truncate">Marisa Monte</p>
      </div>

      <span className="text-[#1ed760] text-3xl">✦</span>
      <span className="text-white text-4xl">⏸</span>
    </div>
<div className="absolute bottom-[58px] left-6 right-6 h-[2px] bg-white/25 rounded-full z-[120] overflow-hidden">
  <div
    className="h-full bg-white rounded-full transition-all duration-200"
    style={{ width: `${progress}%` }}
  />
</div>
    {/* Barra inferior */}
    <div className="absolute bottom-0 left-0 right-0 h-16 bg-black/70 backdrop-blur-xl flex justify-around items-center text-white/55">
     <button
  onClick={() => {
    setSelectedApp(null)
    audioRef.current?.pause()
    audioRef.current.currentTime = 0
  }}
  className="flex flex-col items-center text-white active:scale-95 transition"
>
  <span className="text-3xl">⌂</span>
  <span className="text-xs">Início</span>
</button>

      <div className="flex flex-col items-center active:scale-90 transition-all duration-150">
        <span className="text-3xl">⌕</span>
        <span className="text-xs">Buscar</span>
      </div>

      <div className="flex flex-col items-center text-white">
        <span className="text-3xl">▥</span>
        <span className="text-xs font-bold">Sua Biblioteca</span>
      </div>

      <div className="flex flex-col items-center active:scale-90 transition-all duration-150">
        <span className="text-3xl">＋</span>
        <span className="text-xs">Criar</span>
      </div>
    </div>
    {spotifyPlaylistOpen && (
  <div className="absolute inset-0 z-[300] bg-[#121212] text-white overflow-y-auto [&::-webkit-scrollbar]:hidden animate-in slide-in-from-right duration-500">

    <div className="relative px-5 pt-8 pb-32 bg-gradient-to-b from-zinc-600/80 via-zinc-900 to-[#121212]">

      <button
        onClick={() => setSpotifyPlaylistOpen(false)}
        className="text-4xl mb-5 active:scale-90 transition"
      >
        ‹
      </button>

      <img
        src="/gallery/estrelaplaylist.jpg"
        className="w-[235px] h-[235px] object-cover rounded-lg mx-auto shadow-2xl"
        alt=""
      />

      <h1 className="text-[2.2rem] leading-tight font-black mt-8">
        Sous Amour, Nos Tendresses.
      </h1>

      <p className="text-white/55 text-[1rem] mt-3 leading-relaxed">
        "Eu te amo é como uma canção de amor, que continua a nos envolver mesmo depois da música já ter parado"
      </p>

      <div className="flex items-center gap-2 mt-5">
        <button className="w-9 h-9 rounded-full bg-white/10 text-3xl flex items-center justify-center">
          +
        </button>

        <img
          src="/gallery/spotprof.jpg"
          className="w-8 h-8 rounded-full object-cover"
          alt=""
        />

        <span className="font-bold">Savior</span>
      </div>

      <p className="text-white/50 mt-5 text-sm">
        ✦ 
      </p>
      <button
  onClick={() => window.open('https://open.spotify.com/playlist/1yGQpXJahQ31Qwf6gSJYPt?si=5e6dc43830cc45a4&pt=33d3b93e44b6522365dbb1f49938cd24', '_blank')}
  className="mt-8 w-full bg-[#1ed760] text-black py-4 rounded-full font-bold text-lg active:scale-95 transition"
>
  Ver Playlist Completa
</button>

      
    </div>
  </div>
)}
  </div>
  
       ) : selectedApp === 'Instagram' ? (
  <>
  <div className="h-full bg-black text-white overflow-hidden relative">

    {instagramPage === 'profile' ? (
      <div className="h-full flex flex-col bg-black">

        {/* Topo */}
        <div className="px-5 pt-10 pb-4 flex justify-between items-center">
          <span className="text-3xl font-light">＋</span>

         <button
  onClick={() => setShowAccountSwitcher(true)}
  className="font-bold text-xl active:scale-95 transition"
>
  worldscool6st⌄
</button>

          <div className="flex items-center gap-5">
            <button
              onClick={() => setInstagramPage('direct')}
              className="text-2xl active:scale-90 transition"
            >
              ◌
            </button>

            <button
              onClick={() => setSelectedApp(null)}
              className="text-sm font-semibold text-white/70"
            >
              Sair
            </button>
          </div>
        </div>

        {/* Perfil */}
        <div className="px-5">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img
                src="/profiles/instagram-profile.jpg"
                className="w-24 h-24 rounded-full object-cover border-2 border-white/20"
                alt=""
              />
              <span className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-white text-black flex items-center justify-center text-2xl font-light">
                +
              </span>
            </div>

            <div className="flex-1 flex justify-around text-center">
              <div>
                <p className="font-bold text-xl">0</p>
                <p className="text-sm text-white/80">posts</p>
              </div>
              <div>
                <p className="font-bold text-xl">37</p>
                <p className="text-sm text-white/80">seguidores</p>
              </div>
              <div>
                <p className="font-bold text-xl">39</p>
                <p className="text-sm text-white/80">seguindo</p>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <p className="font-semibold">Savior Bachneri.</p>
            <p className="mt-1">I love my beautiful husband.</p>
            <p className="text-[#f6e58d] mt-1">🔗 instagram.com/starsmelancholy</p>
          </div>

          <div className="flex gap-2 mt-4">
            <button className="flex-1 py-2 rounded-xl bg-white/10 font-semibold">
              Editar
            </button>
            <button className="flex-1 py-2 rounded-xl bg-white/10 font-semibold">
              Compartilhar perfil
            </button>
          </div>

          {/* Destaques */}
<div className="flex gap-5 mt-6">

  <div className="text-center">
    <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center text-4xl">
      +
    </div>
    <p className="text-sm mt-1">Novo</p>
  </div>

  <div className="text-center">
    <div className="w-20 h-20 rounded-full border border-[#f6e58d]/40 overflow-hidden">
      <img src="/gallery/destaque.jpg" className="w-full h-full object-cover" alt="" />
    </div>
    <p className="text-sm mt-1 text-[#f6e58d]">.</p>
  </div>


          </div>
        </div>

        {/* Área de posts */}
        <div className="mt-8 border-t border-white/10 flex justify-around py-3 text-2xl">
          <span className="text-[#f6e58d]">▦</span>
          <span className="text-white/50">▧</span>
          <span className="text-white/50">▢</span>
        </div>

        <div className="flex-1 flex items-center justify-center text-center px-8">
          <div>
            <div className="text-7xl mb-4">🎧</div>
            <p className="text-white/50 text-sm">
              Nenhuma publicação ainda.
            </p>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="h-14 border-t border-white/10 flex justify-around items-center text-2xl">
          <span>⌂</span>
          <span>▷</span>
          <button onClick={() => setInstagramPage('direct')}>➤</button>
          <span>🔎︎</span>
          <img src="/profiles/instagram-profile.jpg" className="w-7 h-7 rounded-full object-cover" alt="" />
        </div>
      </div>

    ) : instagramPage === 'direct' && !selectedChat ? (

<div className="h-full bg-black text-white flex flex-col overflow-hidden animate-in slide-in-from-right duration-500 ease-out fade-in">
  {/* Topo */}
  <div className="px-5 pt-10 pb-5 border-b border-white/10">

    <div className="flex items-center justify-between">

      <button
        onClick={() => setInstagramPage('profile')}
        className="text-3xl"
      >
        ‹
      </button>

      <div className="flex items-center gap-2">
        <h1 className="text-[2rem] font-bold tracking-tight">
          worldscool6st
        </h1>

        <span className="text-xl">⌄</span>
      </div>

      <span className="text-3xl">✎</span>

    </div>

  </div>

  {/* Chats */}
  <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden">

    <div className="px-5 pt-4 flex items-center justify-between mb-4">

      <h2 className="text-[2.1rem] font-bold">
        Mensagens
      </h2>

      <button className="text-white/45ld text-[1.3rem]">
        Pedidos
      </button>

    </div>

    <div className="space-y-1 pb-10">

      {[
        {
          name: 'Sirius. ✭',
          preview: 'Reagiu com ⭐ à sua mensagem',
          time: '52 min',
          img: '/profiles/sirius.jpg',
          story: true,
        },

        {
          name: 'Us.',
          preview: 'Enviada há 3 min',
          time: '',
          img: '/profiles/us.jpg',
        },

        {
          name: 'Hiko.',
          preview: 'Online há 22 min',
          time: '',
          img: '/profiles/hihi.jpg',
        },

        {
          name: 'Pietro.',
          preview: 'Enviada há 5 h',
          time: '',
          img: '/profiles/buddy.jpg',
        },


        {
          name: 'Ada.',
          preview: 'Online há 25 min',
          time: '',
          img: '/profiles/ada.jpg',
          story: true,
        },


      ].map((chat, index) => (

        <button
          key={index}
          onClick={() => {
  if (chat.name.includes('Sirius')) {
    setSelectedChat(chat)
  }
}}
          className="w-full px-5 py-3 flex items-center gap-4 active:bg-white/5 transition"
        >

          {/* Foto */}
          <div
            className={`
              w-[74px] h-[74px] rounded-full p-[3px]
              ${chat.story
                ? 'bg-[linear-gradient(45deg,#ff00aa,#ff8800,#ffe600)]'
                : 'bg-transparent'}
            `}
          >

            <img
              src={chat.img}
              className="w-full h-full rounded-full object-cover border border-black/10"
              alt=""
            />

          </div>

          {/* Texto */}
          <div className="flex-1 text-left min-w-0">

            <p className="text-[1.15rem] font-medium truncate">
              {chat.name}
            </p>

            <p className="text-white/45 truncate mt-[2px]">
              {chat.preview}
              {chat.time && ` · ${chat.time}`}
            </p>

          </div>

          {/* Camera */}
          <span className="text-[2rem] text-black/35">
            📷
          </span>

        </button>

      ))}

    </div>

  </div>

</div>
    ) : (

      <div className="h-full bg-black flex flex-col relative overflow-hidden">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(246,229,141,0.12),transparent_55%)]" />

        <div className="relative z-10 px-5 pt-10 pb-4 flex items-center gap-3 border-b border-white/10">
          <button
            onClick={() => setSelectedChat(null)}
            className="text-3xl"
          >
            ‹
          </button>

          <img
            src={selectedChat.img}
            className="w-10 h-10 rounded-full object-cover"
            alt=""
          />

          <div className="flex-1">
            <p className="font-semibold">{selectedChat.name}</p>
            <p className="text-xs text-white/45">Online agora</p>
          </div>

          <span className="text-2xl">☎</span>
        </div>

        <div className="relative z-10 flex-1 px-4 py-6 space-y-4 overflow-y-auto [&::-webkit-scrollbar]:hidden">

  <p className="text-center text-xs text-white/35">2 DE MAR., 06:47</p>

  <div className="max-w-[82%] bg-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-sm">
    Oi, bê! Você curtiu meu l4dm. 👋🏻
  </div>

  <div className="max-w-[82%] bg-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-sm">
    Que legal, você faz o Nicholas.
  </div>

  <div className="max-w-[75%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">
    Bom dia, xuxu.
  </div>

  <div className="ml-auto max-w-[82%]">
    <p className="text-white/45 text-xs mb-1 text-right">Você respondeu</p>
    <div className="bg-white/10 text-white/55 rounded-3xl px-4 py-3 text-sm">
      Que legal, você faz o Nicholas.
    </div>
  </div>

  <div className="max-w-[75%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">
    Cê gostou?
  </div>

  <div className="max-w-[82%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">
    Pensei em mudar mas...
  </div>

  <div className="max-w-[75%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">
    Combina comigo.
  </div>

  <div className="max-w-[75%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">
    Como você tá?
  </div>

  {!moreMessagesUnlocked ? (
    <div className="mt-8 rounded-3xl border border-dashed border-white/35 p-5 text-center bg-white/5">
      <p className="text-white font-semibold text-sm">🔒 Ver mais mensagens</p>
      <p className="text-white/45 text-xs mt-2">Digite a senha para continuar</p>

      <button
        onClick={() => setShowMoreMessagesPopup(true)}
        className="mt-4 px-8 py-3 rounded-2xl bg-white/10 text-white font-semibold active:scale-95 transition"
      >
        Ver mais
      </button>
    </div>
  ) : (
    <div className="space-y-4">

  <p className="text-center text-xs text-white/35">
    30 DE MAR., 09:00
  </p>

  <div className="max-w-[75%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">
    Tudo bem.
  </div>

  <div className="max-w-[82%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">
    Eu sei que você me considera o homem mais lindo do mundo.
  </div>

  <div className="max-w-[75%] bg-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-sm">
    Cala a boca, durr.
  </div>

  <div className="max-w-[75%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">
    Eu só calo se você me beijar.
  </div>

  <div className="max-w-[82%] bg-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-sm">
    Vou bater na sua boca de novo.
  </div>

  <div className="max-w-[82%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">
    Eu gosto quando você me bate.
  </div>

  <div className="max-w-[82%] bg-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-sm">
    Você gosta de tudo que me envolve.
  </div>

  <div className="max-w-[82%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">
    Por que eu não gostaria?
  </div>
<div className="space-y-4 pt-8">

  <p className="text-center text-xs text-white/35">
    12 DE ABR., 21:40
  </p>

  <div className="max-w-[82%] bg-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-sm">
    Eu quero uma casa bem nossa cara.
  </div>

  <div className="max-w-[90%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">
    Quero um sofá grande porque eu gosto de deitar no sofá.
  </div>

  <div className="max-w-[75%] bg-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-sm">
    Anotando. ✍🏻
  </div>

  <div className="max-w-[90%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">
    A nossa casa não precisa ser muito grande.
  </div>

  <div className="max-w-[60%] bg-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-sm">
    Não precisa.
  </div>

  <div className="max-w-[82%] bg-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-sm">
    Só o suficiente pra gente.
  </div>

  <div className="relative max-w-[95%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">

    Só não pode ter degrau e tudo precisa ser um pouco grande por causa da Elisa.

    <div className="absolute -bottom-3 left-4 bg-white rounded-full px-2 py-[2px] text-xs shadow-lg">
      ⭐
    </div>

  </div>

  <div className="max-w-[75%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm mt-5">
    Quina sempre redonda.
  </div>

  <div className="relative max-w-[82%] bg-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-sm">

    Você é tão o meu sonho. ☹️

    <div className="absolute -bottom-3 left-4 bg-[#ff2d55] rounded-full px-2 py-[2px] text-xs shadow-lg">
      ❤️
    </div>

  </div>
<div className="space-y-4 pt-8">

  <p className="text-center text-xs text-white/35">
    26 DE ABR., 23:00
  </p>

  <div className="max-w-[75%] bg-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-sm">
    Você é maluquinho.
  </div>

  <div className="max-w-[60%] bg-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-sm">
    Eu amo isso.
  </div>

  <div className="relative max-w-[92%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">

    Eu sou completamente maluco por você.

    <div className="absolute -bottom-3 left-4 bg-white rounded-full px-2 py-[2px] text-xs shadow-lg">
      ⭐
    </div>

  </div>

  <div className="relative max-w-[95%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm mt-5">

    Se abrir a minha cabeça vai sair um monte de Felipe.

    <div className="absolute -bottom-3 left-4 bg-white rounded-full px-2 py-[2px] text-xs shadow-lg">
      ⭐
    </div>

  </div>

  <div className="max-w-[40%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm mt-5">
    Assim
  </div>

  <div className="relative max-w-[92%] ml-auto bg-[#e6007e] rounded-3xl rounded-br-md px-4 py-3 text-sm">

    Felipe, felipe, felipe, felipe... 💭💭

    <div className="absolute -bottom-3 left-4 bg-white rounded-full px-2 py-[2px] text-xs shadow-lg">
      ⭐
    </div>

  </div>

  <div className="max-w-[95%] bg-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-sm mt-5">
    KKKKKKKKKKKKKKK VOCÊ É LINDO.
  </div>

  <div className="relative max-w-[82%] bg-white/10 rounded-3xl rounded-bl-md px-4 py-3 text-sm">

    Tudo em você é lindo.

    <div className="absolute -bottom-3 left-4 bg-[#ff2d55] rounded-full px-2 py-[2px] text-xs shadow-lg">
      💖
    </div>

  </div>

</div>
</div>
    </div>
  )}

</div>
{showMoreMessagesPopup && (
  <div className="absolute inset-0 z-[500] bg-black/40 backdrop-blur-3xl flex items-center justify-center px-8">
    <div className="w-full bg-zinc-950 border border-white/10 rounded-[2rem] p-6 text-center shadow-2xl animate-[popupCard_0.55s_cubic-bezier(0.22,1,0.36,1)]">

      <div className="text-4xl mb-3">✦</div>

      <h2 className="text-white text-xl font-bold">
        Mensagens bloqueadas
      </h2>

      <p className="text-white/45 text-sm mt-2">
        Você é a minha melhor vista.
      </p>

      <input
        value={moreMessagesPassword}
        onChange={(e) => setMoreMessagesPassword(e.target.value)}
        placeholder="Digite a senha"
        className="mt-5 w-full rounded-2xl bg-white/10 border border-white/10 px-4 py-3 text-white text-center outline-none"
      />

      <button
        onClick={() => {
          if (moreMessagesPassword.toLowerCase().trim() === 'estrela') {
  setMoreMessagesUnlocked(true)
  setShowMoreMessagesPopup(false)
  setMoreMessagesPassword('')

  if (stars < 2) {
    setStars(2)
    setShowStarPopup(true)
  }
}
        }}
        className="mt-4 w-full rounded-2xl bg-[#e6007e] py-3 text-white font-bold active:scale-95 transition"
      >
        Desbloquear
      </button>

      <button
        onClick={() => {
          setShowMoreMessagesPopup(false)
          setMoreMessagesPassword('')
        }}
        className="mt-3 text-white/50 text-sm"
      >
        Cancelar
      </button>

    </div>
  </div>
)}
        <div className="relative z-10 p-4">
          <div className="h-12 rounded-full bg-white/10 border border-white/10 flex items-center px-4 gap-3">
            <span>📷</span>
            <span className="text-white/40 text-sm flex-1">Mensagem...</span>
            <span>🎙</span>
            <span>🖼</span>
          </div>
        </div>
      </div>

    )}
  </div>
  {showAccountSwitcher && (
  <div className="absolute inset-0 z-[600] bg-black/60 backdrop-blur-md flex items-end">
    <div className="w-full bg-zinc-950 rounded-t-[2rem] border border-white/10 p-5 animate-in slide-in-from-bottom duration-300">

      <div className="w-12 h-1 bg-white/30 rounded-full mx-auto mb-5" />

      <button className="w-full flex items-center gap-4 py-4">
        <img
          src="/profiles/instagram-profile.jpg"
          className="w-14 h-14 rounded-full object-cover"
          alt=""
        />
        <span className="text-white text-xl font-semibold flex-1 text-left">
          worldscool6st
        </span>
        <span className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center text-white">
          ✓
        </span>
      </button>

      <button
        onClick={() => {
          setShowAccountSwitcher(false)
          setSecretAccountFound(true)
        }}
        className="w-full flex items-center gap-4 py-4 border-t border-white/10"
      >
        <img
          src="/profiles/secret-profile.jpg"
          className="w-14 h-14 rounded-full object-cover"
          alt=""
        />
        <div className="flex-1 text-left">
          <p className="text-white text-xl font-semibold">1405s26</p>
          <p className="text-white/45">• 1 conversa</p>
        </div>
      </button>

      <button className="w-full flex items-center gap-4 py-4 border-t border-white/10">
        <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-4xl">
          +
        </div>
        <span className="text-white text-lg">Adicionar conta do Instagram</span>
      </button>

      <button
        onClick={() => setShowAccountSwitcher(false)}
        className="w-full mt-3 py-3 text-white/50"
      >
        Cancelar
      </button>
    </div>
  </div>
)}
{secretAccountFound && (
  <div className="absolute inset-0 z-[700] bg-black/60 backdrop-blur-xl flex items-center justify-center p-8">
    <div className="bg-white rounded-[2rem] p-7 text-center shadow-2xl max-w-[280px] animate-in zoom-in duration-300">
      <div className="text-5xl mb-4">🕵️‍♀️</div>

      <h2 className="text-black text-xl font-bold">
        Você achou a minha conta secreta
      </h2>

      <button
        onClick={() => setSecretAccountFound(false)}
        className="mt-6 w-full bg-black text-white py-3 rounded-full font-bold active:scale-95 transition"
      >
        Continuar
      </button>
    </div>
  </div>
)}
</>
        ) : (
  <div className="h-full bg-black relative p-6 text-white">

    {/* Botão fechar */}
    <div className="absolute top-14 right-6 z-20">
      <button
        onClick={() => setSelectedApp(null)}
        className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 text-white text-2xl flex items-center justify-center active:scale-90 transition"
      >
        ✕
      </button>
    </div>

    <div className="mt-24">
      <p className="text-zinc-400 text-center mt-20 italic">
        App {selectedApp} em manutenção...
      </p>
    </div>

  </div>
)}
      </div>
    </div>
  </div>
)}
{/* Barrinha Home */}
<div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/40 rounded-full z-[110]" />
</div>
)}
{/* Popup Senha Spotify */}
{showSpotifyPassword && (
  <div className="absolute inset-0 z-[400] bg-black/70 backdrop-blur-sm flex items-center justify-center p-8">

    <div className="bg-[#121212] border border-white/10 rounded-[2.5rem] p-8 w-full max-w-[300px] text-center animate-in zoom-in duration-300 shadow-2xl">

      <div className="text-5xl mb-4">🔒</div>

      <h2 className="text-white text-2xl font-bold">
        Playlist secreta
      </h2>

      <p className="text-zinc-400 text-sm mt-2 mb-6">
        Que tal tirar uma selfie?
      </p>

      <input
        value={spotifyPassword}
        onChange={(e) =>
          setSpotifyPassword(e.target.value)
        }
        placeholder="Digite a senha"
        className="w-full bg-white/10 border border-white/10 rounded-2xl px-4 py-3 text-white outline-none mb-4"
      />

      <button
        onClick={() => {
          if (
            spotifyPassword
              .toLowerCase()
              .trim() === 'sant'
          ) {
  setSpotifyUnlocked(true)
  setShowSpotifyPassword(false)

  setSpotifyPlaylistOpen(true)

  setCurrentSong('/audio/musica-secreta.mp3')

  setTimeout(() => {
    audioRef.current?.load()

    audioRef.current.volume = 0.05

    audioRef.current?.play()
  }, 100)

  setStars(3)
  setShowStarPopup(true)
}
        }}
        className="w-full bg-white text-black py-3 rounded-full font-bold active:scale-95 transition"
      >
        Desbloquear
      </button>

      <button
        onClick={() =>
          setShowSpotifyPassword(false)
        }
        className="mt-3 text-white/50 text-sm"
      >
        cancelar
      </button>

    </div>
  </div>
)}
{/* Popup de Estrela */}
{showStarPopup && (
  <div className="absolute inset-0 z-[200] bg-black/40 backdrop-blur-2xl flex items-center justify-center p-8 animate-[popupFade_0.45s_cubic-bezier(0.22,1,0.36,1)]">
  <div className="bg-white rounded-[2.5rem] p-8 text-center max-w-[280px] shadow-2xl animate-[popupCard_0.55s_cubic-bezier(0.22,1,0.36,1)]">
      <div className="text-5xl mb-4">⭐</div>

      <h2 className="text-2xl font-bold text-black">
        Parabéns!
      </h2>

      <p className="text-zinc-500 mb-6">
        Você encontrou uma estrela.
      </p>

      <p className="text-3xl font-black text-black">
        {stars}/4
      </p>

      <button 
        onClick={() => setShowStarPopup(false)} 
        className="mt-6 w-full bg-black text-white py-4 rounded-full font-bold active:scale-95 transition"
      >
        Continuar
      </button>
    </div>
  </div>
)}
{/* Popup de Dica */}
{showHintPopup && (
  <div className="absolute inset-0 z-[250] bg-black/40 backdrop-blur-2xl flex items-center justify-center p-8 animate-[popupFade_0.45s_cubic-bezier(0.22,1,0.36,1)]">
  <div className="bg-white rounded-[2.5rem] p-8 text-center max-w-[280px] shadow-2xl animate-[popupCard_0.55s_cubic-bezier(0.22,1,0.36,1)]">
      
      <div className="text-5xl mb-4">💡</div>

      <h2 className="text-2xl font-bold text-black">
        Dica da Senha
      </h2>

      <p className="text-zinc-500 mt-4 leading-relaxed">
        Primeiro aniversário
      </p>

      <button 
        onClick={() => setShowHintPopup(false)}
        className="mt-6 w-full bg-black text-white py-4 rounded-full font-bold active:scale-95 transition"
      >
        Entendi
      </button>

    </div>
  </div>
)}
<audio
  ref={audioRef}
  src={currentSong}
/>
<style jsx global>{`
@keyframes goldFade {
  0% {
    opacity: 0;
  }

  35% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
}

@keyframes goldPulse {
  0% {
    transform: scale(0.3);
    opacity: 0;
  }

  50% {
    transform: scale(1.1);
    opacity: 1;
  }

  100% {
    transform: scale(1.8);
    opacity: 0;
  }
}

@keyframes goldLine {
  0% {
    transform: scaleX(0);
    opacity: 0;
  }

  45% {
    transform: scaleX(1);
    opacity: 1;
  }

  100% {
    transform: scaleX(1.4);
    opacity: 0;
  }
}

@keyframes goldParticle {
  0% {
    opacity: 0;
    transform: scale(0.5) translateY(20px);
  }

  50% {
    opacity: 1;
  }

  100% {
    opacity: 0;
    transform: scale(1.4) translateY(-35px);
  }
}
@keyframes albumStar {

  0%, 100% {
    opacity: 0.2;
    transform: scale(0.7) translateY(0px);
  }

  50% {
    opacity: 1;
    transform: scale(1.3) translateY(-4px);
  }

}
@keyframes starTwinkle {
  0%, 100% {
    opacity: 0.25;
    transform: scale(0.8);
  }

  50% {
    opacity: 1;
    transform: scale(1.25);
  }
}

@keyframes starOrbit {
  from {
    transform: rotate(-12deg);
  }

  to {
    transform: rotate(348deg);
  }
}
@keyframes notificationFloat {
  0% {
    opacity: 0;
    transform: translateY(-30px) scale(0.92);
    filter: blur(10px);
  }

  60% {
    opacity: 1;
    transform: translateY(6px) scale(1.01);
    filter: blur(0);
  }

  100% {
    opacity: 1;
    transform: translateY(0px) scale(1);
    filter: blur(0);
  }
}
 @keyframes photoOpen {
  0% {
    opacity: 0;
    transform: scale(0.88) translateY(20px);
    filter: blur(10px);
  }

  60% {
    opacity: 1;
    transform: scale(1.02) translateY(0);
    filter: blur(0);
  }

  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
    filter: blur(0);
  }
}
  @keyframes spotifyProgress {
  0% {
    width: 0%;
  }

  100% {
    width: 100%;
  }
}
  @keyframes unlockScreen {
  0% {
    opacity: 0;
    transform: scale(1.04);
    filter: blur(12px);
  }

  100% {
    opacity: 1;
    transform: scale(1);
    filter: blur(0px);
  }
}@keyframes homeUnlock {
  0% {
    opacity: 0;
    transform: scale(1.08);
    filter: blur(18px);
  }

  45% {
    opacity: 1;
  }

  100% {
    opacity: 1;
    transform: scale(1);
    filter: blur(0px);
  }
    @keyframes popupFade {
  0% {
    opacity: 0;
    backdrop-filter: blur(0px);
  }

  100% {
    opacity: 1;
    backdrop-filter: blur(20px);
  }
}

@keyframes popupCard {
  0% {
    opacity: 0;
    transform: scale(0.88) translateY(35px);
    filter: blur(12px);
  }

  60% {
    opacity: 1;
  }

  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
    filter: blur(0px);
  }
}
`}</style>

<audio
  ref={audioRef}
  autoPlay
  onTimeUpdate={() => {
    if (audioRef.current) {
      const current =
        audioRef.current.currentTime

      const duration =
        audioRef.current.duration || 1

      setProgress((current / duration) * 100)
    }
  }}
>
  <source src={currentSong} type="audio/mpeg" />
</audio>
  </div>
</div>
</div>
  )
}