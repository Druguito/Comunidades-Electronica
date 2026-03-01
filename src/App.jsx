import { useState, useRef, useEffect } from 'react'
import CommunitySelector from './components/CommunitySelector'
import CommunityPage from './components/CommunityPage'
import TransitionLoader from './components/TransitionLoader'
import IntroLoader from './components/IntroLoader'
import MiniPlayer from './components/MiniPlayer'
import { backgroundTrack } from './data/communities'
import './App.css'

function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [introReady, setIntroReady] = useState(false)
  const [userInteracted, setUserInteracted] = useState(false)
  const [selectedCommunity, setSelectedCommunity] = useState(null)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [showPage, setShowPage] = useState(false)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const [backgroundMusicPlaying, setBackgroundMusicPlaying] = useState(false)
  const musicStartedRef = useRef(false)
  const introMusicStartedRef = useRef(false)

  // Usuario hizo click en "Entrar"
  const handleUserInteraction = () => {
    setUserInteracted(true)
  }

  // Manejar cuando la música de background empieza/para
  const handleBackgroundMusicChange = (playing) => {
    setBackgroundMusicPlaying(playing)
    if (playing && !introMusicStartedRef.current) {
      introMusicStartedRef.current = true
      // Notificar al IntroLoader que la música está lista
      if (window.__introMusicReady) {
        window.__introMusicReady()
      }
    }
  }

  // Cuando la intro termina, mostrar el selector
  const handleIntroReady = () => {
    setIntroReady(true)
    setTimeout(() => {
      setShowIntro(false)
    }, 100)
  }

  // Fallback para intro: si después de 4 segundos de interacción no suena, continuar igual
  useEffect(() => {
    if (userInteracted && showIntro && !introReady) {
      const fallback = setTimeout(() => {
        if (!introMusicStartedRef.current) {
          handleIntroReady()
        }
      }, 4000)
      return () => clearTimeout(fallback)
    }
  }, [userInteracted, showIntro, introReady])

  const handleSelect = (community) => {
    setSelectedCommunity(community)
    setIsTransitioning(true)
    setShowPage(false)
    musicStartedRef.current = false
    window.scrollTo(0, 0)
  }

  // Fallback: si la música no carga en 5 segundos, mostrar página igual
  useEffect(() => {
    if (isTransitioning && !showPage) {
      const fallback = setTimeout(() => {
        if (!musicStartedRef.current) {
          musicStartedRef.current = true
          setIsTransitioning(false)
          setShowPage(true)
        }
      }, 5000)
      return () => clearTimeout(fallback)
    }
  }, [isTransitioning, showPage])

  // Cuando la música empieza a sonar, mostrar la página
  const handleMusicStateChange = (playing) => {
    setIsMusicPlaying(playing)
    if (playing && isTransitioning && !musicStartedRef.current) {
      musicStartedRef.current = true
      // Pequeño delay para que se vea la transición
      setTimeout(() => {
        setIsTransitioning(false)
        setShowPage(true)
      }, 600)
    }
  }

  const handleBack = () => {
    setSelectedCommunity(null)
    setIsTransitioning(false)
    setShowPage(false)
    musicStartedRef.current = false
    window.scrollTo(0, 0)
  }

  return (
    <div className="app">
      {/* Intro de la página principal */}
      {showIntro && (
        <IntroLoader 
          onReady={handleIntroReady} 
          onUserInteraction={handleUserInteraction}
        />
      )}

      {/* MiniPlayer de background - se muestra solo después de interacción del usuario */}
      {userInteracted && !selectedCommunity && (
        <MiniPlayer 
          trackUrl={backgroundTrack.url}
          accentColor="#ff00ff"
          startTime={backgroundTrack.startTime}
          onPlayStateChange={handleBackgroundMusicChange}
          autoPlay={true}
        />
      )}

      {/* Contenido principal (después de la intro) */}
      {!showIntro && (
        <>
          {selectedCommunity ? (
            <>
              {isTransitioning && (
                <TransitionLoader 
                  community={selectedCommunity}
                />
              )}
              {showPage && (
                <CommunityPage 
                  community={selectedCommunity} 
                  onBack={handleBack}
                  hidePlayer={true}
                />
              )}
              {/* Reproductor global que persiste durante transición y página */}
              <MiniPlayer 
                trackUrl={selectedCommunity.soundcloudUrl}
                accentColor={selectedCommunity.color}
                startTime={selectedCommunity.startTime}
                onPlayStateChange={handleMusicStateChange}
                autoPlay={true}
              />
            </>
          ) : (
            <CommunitySelector 
              onSelect={handleSelect} 
              isMusicPlaying={backgroundMusicPlaying}
            />
          )}
        </>
      )}
    </div>
  )
}

export default App
