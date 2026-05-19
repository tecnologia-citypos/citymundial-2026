import React, { useState, useEffect } from 'react';

// === COMPONENTE DE LOGOTIPO OFICIAL (SVG RESPONSIVO) ===
const CityMundialLogo = ({ className = "w-full max-w-[320px] h-auto" }) => (
  <svg className={className} viewBox="0 0 2160 286" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0_33_3" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="804" y="0" width="314" height="285">
      <path d="M804.335 0H1117.76V284.577H804.335V0Z" fill="white"/>
    </mask>
    <g mask="url(#mask0_33_3)">
      <path d="M951.869 284.577H919.247V183.341H804.825V0.472033H837.446V151.39H951.869V284.577ZM1066.29 0V133.195H855.391V0.472033L887.319 0V100.536H1034.13V0H1066.29ZM1116.86 183.341H1002.43V284.577H970.049V151.154H1084.46V0H1116.86V183.341Z" fill="#3CB548"/>
    </g>
    <mask id="mask1_33_3" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="459" y="0" width="314" height="286">
      <path d="M459.284 0.593872H772.71V285.046H459.284V0.593872Z" fill="white"/>
    </mask>
    <g mask="url(#mask1_33_3)">
      <path d="M772.452 33.3676V0.944824H460.884V83.5138H575.306V285.05H658.265V83.5138H772.452V33.3676Z" fill="white"/>
    </g>
    <mask id="mask2_33_3" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="0" y="0" width="314" height="285">
      <path d="M0 0.0511475H313.427V284.503H0V0.0511475Z" fill="white"/>
    </mask>
    <g mask="url(#mask2_33_3)">
      <path d="M312.903 9.32786V0.469849H1.57104V284.575H313.368V202.006H84.0653V83.0389H313.368V9.32786H312.903Z" fill="white"/>
    </g>
    <mask id="mask3_33_3" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="344" y="0" width="84" height="286">
      <path d="M344.58 0.593872H427.657V285.046H344.58V0.593872Z" fill="white"/>
    </mask>
    <g mask="url(#mask3_33_3)">
      <path d="M395.377 0.936279H344.811V285.042H427.305V0.936279H395.377Z" fill="white"/>
    </g>
    <mask id="mask4_33_3" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="1157" y="0" width="314" height="285">
      <path d="M1157.41 0.130737H1470.84V284.583H1157.41V0.130737Z" fill="white"/>
    </mask>
    <g mask="url(#mask4_33_3)">
      <path d="M1158.81 284.575H1241.08V83.0389H1388.12V100.998H1261.82V183.575H1470.38V0.469849H1158.81V284.575Z" fill="white"/>
    </g>
    <mask id="mask5_33_3" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="1502" y="0" width="315" height="285">
      <path d="M1502.94 0.130737H1816.36V284.583H1502.94V0.130737Z" fill="white"/>
    </mask>
    <g mask="url(#mask5_33_3)">
      <path fillRule="evenodd" clipRule="evenodd" d="M1667.76 0.460693H1814.58V284.566H1503.01V0.460693H1667.76ZM1732.31 201.761V83.0297H1585.27V201.761H1732.31Z" fill="white"/>
    </g>
    <mask id="mask6_33_3" style={{ maskType: 'luminance' }} maskUnits="userSpaceOnUse" x="1846" y="0" width="314" height="285">
      <path d="M1846.57 0.130737H2160V284.583H1846.57V0.130737Z" fill="white"/>
    </mask>
    <g mask="url(#mask6_33_3)">
      <path d="M2158.76 83.0297V70.6683H2159V9.55472H2158.52L2158.3 0.460693H1847.19V183.566H2076.5V201.997H1847.19V215.059H1846.96V276.173H1847.19V284.566H2158.76V173.999H2159V112.886H2158.76V100.989H1929.45V83.0297H2158.76Z" fill="white"/>
    </g>
  </svg>
);

// === SELECCIONES Y PARTIDOS DEL MUNDIAL 2026 (FIXTURE REAL INICIAL) ===
const INITIAL_MATCHES = [
  { id: 1, group: 'Grupo A', date: '11 de Junio, 2026', time: '15:00', stadium: 'Estadio Azteca, CDMX', home: 'México', homeFlag: '🇲🇽', away: 'Sudáfrica', awayFlag: '🇿🇦', actualHome: null, actualAway: null },
  { id: 2, group: 'Grupo A', date: '11 de Junio, 2026', time: '22:00', stadium: 'Estadio Guadalajara', home: 'Corea del Sur', homeFlag: '🇰🇷', away: 'República Checa', awayFlag: '🇨🇿', actualHome: null, actualAway: null },
  { id: 3, group: 'Grupo B', date: '12 de Junio, 2026', time: '15:00', stadium: 'Estadio de Toronto', home: 'Canadá', homeFlag: '🇨🇦', away: 'Bosnia y Herzegovina', awayFlag: '🇧🇦', actualHome: null, actualAway: null },
  { id: 4, group: 'Grupo D', date: '12 de Junio, 2026', time: '21:00', stadium: 'Estadio de Los Ángeles', home: 'Estados Unidos', homeFlag: '🇺🇸', away: 'Paraguay', awayFlag: '🇵🇾', actualHome: null, actualAway: null },
  { id: 5, group: 'Grupo B', date: '13 de Junio, 2026', time: '15:00', stadium: 'Bahía de San Francisco', home: 'Catar', homeFlag: '🇶🇦', away: 'Suiza', awayFlag: '🇨🇭', actualHome: null, actualAway: null },
  { id: 6, group: 'Grupo C', date: '13 de Junio, 2026', time: '18:00', stadium: 'MetLife Stadium, NY/NJ', home: 'Brasil', homeFlag: '🇧🇷', away: 'Marruecos', awayFlag: '🇲🇦', actualHome: null, actualAway: null },
  { id: 7, group: 'Grupo C', date: '13 de Junio, 2026', time: '21:00', stadium: 'Estadio de Boston', home: 'Haití', homeFlag: '🇭🇹', away: 'Escocia', awayFlag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', actualHome: null, actualAway: null },
  { id: 8, group: 'Grupo E', date: '14 de Junio, 2026', time: '13:00', stadium: 'Estadio de Houston', home: 'Alemania', homeFlag: '🇩🇪', away: 'Curazao', awayFlag: '🇨🇼', actualHome: null, actualAway: null },
  { id: 9, group: 'Grupo F', date: '14 de Junio, 2026', time: '16:00', stadium: 'Estadio de Dallas', home: 'Países Bajos', homeFlag: '🇳🇱', away: 'Japón', awayFlag: '🇯🇵', actualHome: null, actualAway: null },
  { id: 10, group: 'Grupo E', date: '14 de Junio, 2026', time: '19:00', stadium: 'Estadio de Filadelfia', home: 'Costa de Marfil', homeFlag: '🇨🇮', away: 'Ecuador', awayFlag: '🇪🇨', actualHome: null, actualAway: null },
  { id: 11, group: 'Grupo H', date: '15 de Junio, 2026', time: '12:00', stadium: 'Estadio de Atlanta', home: 'España', homeFlag: '🇪🇸', away: 'Cabo Verde', awayFlag: '🇨🇻', actualHome: null, actualAway: null },
  { id: 12, group: 'Grupo G', date: '15 de Junio, 2026', time: '15:00', stadium: 'Estadio de Seattle', home: 'Bélgica', homeFlag: '🇧🇪', away: 'Egipto', awayFlag: '🇪🇬', actualHome: null, actualAway: null },
  { id: 13, group: 'Grupo H', date: '15 de Junio, 2026', time: '18:00', stadium: 'Estadio de Miami', home: 'Arabia Saudita', homeFlag: '🇸🇦', away: 'Uruguay', awayFlag: '🇺🇾', actualHome: null, actualAway: null },
  { id: 14, group: 'Grupo J', date: '16 de Junio, 2026', time: '21:00', stadium: 'Estadio de Kansas City', home: 'Argentina', homeFlag: '🇦🇷', away: 'Argelia', awayFlag: '🇩🇿', actualHome: null, actualAway: null },
  { id: 15, group: 'Grupo I', date: '16 de Junio, 2026', time: '19:00', stadium: 'MetLife Stadium, NY/NJ', home: 'Francia', homeFlag: '🇫🇷', away: 'Senegal', awayFlag: '🇸🇳', actualHome: null, actualAway: null },
];

// Catálogo de Selecciones para auto-completar en Admin
const TEAM_PRESETS = [
  { name: 'México', flag: '🇲🇽' },
  { name: 'Estados Unidos', flag: '🇺🇸' },
  { name: 'Canadá', flag: '🇨🇦' },
  { name: 'Argentina', flag: '🇦🇷' },
  { name: 'Brasil', flag: '🇧🇷' },
  { name: 'Francia', flag: '🇫🇷' },
  { name: 'España', flag: '🇪🇸' },
  { name: 'Alemania', flag: '🇩🇪' },
  { name: 'Inglaterra', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { name: 'Italia', flag: '🇮🇹' },
  { name: 'Países Bajos', flag: '🇳🇱' },
  { name: 'Portugal', flag: '🇵🇹' },
  { name: 'Uruguay', flag: '🇺🇾' },
  { name: 'Colombia', flag: '🇨🇴' },
  { name: 'Ecuador', flag: '🇪🇨' },
  { name: 'Marruecos', flag: '🇲🇦' },
  { name: 'Japón', flag: '🇯🇵' },
  { name: 'Corea del Sur', flag: '🇰🇷' },
  { name: 'Bélgica', flag: '🇧🇪' },
  { name: 'Croacia', flag: '🇭🇷' },
  { name: 'Senegal', flag: '🇸🇳' },
  { name: 'Catar', flag: '🇶🇦' },
  { name: 'Arabia Saudita', flag: '🇸🇦' },
  { name: 'Egipto', flag: '🇪🇬' },
];

const STAGE_PRESETS = [
  'Grupo A', 'Grupo B', 'Grupo C', 'Grupo D', 'Grupo E', 'Grupo F', 'Grupo G', 'Grupo H', 'Grupo I', 'Grupo J', 'Grupo K', 'Grupo L',
  'Octavos de Final', 'Cuartos de Final', 'Semifinal', 'Tercer Lugar', 'Gran Final'
];

// === SÓLO SE MANTIENE EL USUARIO ADMINISTRADOR ===
const MOCK_USERS = [
  {
    id: 'user-admin',
    name: 'Administrador Quiniela',
    email: 'admin@empresa.com',
    password: 'admin2026',
    isAdmin: true,
    predictions: {}
  }
];

export default function App() {
  // --- Estados de la Aplicación (Usando nueva versión de claves localStorage para reiniciar la memoria local) ---
  const [matches, setMatches] = useState(() => {
    const saved = localStorage.getItem('citymundial_2026_v2_matches');
    return saved ? JSON.parse(saved) : INITIAL_MATCHES;
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('citymundial_2026_v2_users');
    return saved ? JSON.parse(saved) : MOCK_USERS;
  });

  // Estado del usuario autenticado
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('citymundial_2026_v2_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // Interfaz de Autenticación
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Formulario Registro
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  // Navegación principal
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroupFilter, setSelectedGroupFilter] = useState('Todos');
  const [showNotification, setShowNotification] = useState(null);

  // Estados del Formulario para Agregar Partidos
  const [newMatchGroup, setNewMatchGroup] = useState('Octavos de Final');
  const [newMatchDate, setNewMatchDate] = useState('');
  const [newMatchTime, setNewMatchTime] = useState('');
  const [newMatchStadium, setNewMatchStadium] = useState('');
  const [newMatchHome, setNewMatchHome] = useState('');
  const [newMatchHomeFlag, setNewMatchHomeFlag] = useState('🏳️');
  const [newMatchAway, setNewMatchAway] = useState('');
  const [newMatchAwayFlag, setNewMatchAwayFlag] = useState('🏳️');

  // Sincronizar cambios en localStorage
  useEffect(() => {
    localStorage.setItem('citymundial_2026_v2_matches', JSON.stringify(matches));
  }, [matches]);

  useEffect(() => {
    localStorage.setItem('citymundial_2026_v2_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('citymundial_2026_v2_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('citymundial_2026_v2_current_user');
    }
  }, [currentUser]);

  // Mostrar Notificación temporal
  const triggerNotification = (message, type = 'success') => {
    setShowNotification({ message, type });
    setTimeout(() => setShowNotification(null), 4000);
  };

  // --- Lógica de Negocio: Cálculo de Puntos ---
  const calculateMatchPoints = (prediction, actual) => {
    if (!prediction || prediction.home === undefined || prediction.away === undefined) return 0;
    if (actual.home === null || actual.away === null) return 0;

    const predHome = parseInt(prediction.home);
    const predAway = parseInt(prediction.away);
    const actHome = parseInt(actual.home);
    const actAway = parseInt(actual.away);

    // 1. Marcador exacto: 3 puntos
    if (predHome === actHome && predAway === actAway) {
      return 3;
    }

    // 2. Acertar el ganador / empate: 1 punto
    const predResult = predHome > predAway ? 'H' : predHome < predAway ? 'A' : 'D';
    const actResult = actHome > actAway ? 'H' : actHome < actAway ? 'A' : 'D';

    if (predResult === actResult) {
      return 1;
    }

    return 0;
  };

  const getUserTotalPoints = (user) => {
    let total = 0;
    matches.forEach(match => {
      const pred = user.predictions[match.id];
      if (pred) {
        total += calculateMatchPoints(pred, match);
      }
    });
    return total;
  };

  const getUserStats = (user) => {
    let exacts = 0;
    let outcomes = 0;
    let missed = 0;
    let predictedCount = 0;

    matches.forEach(match => {
      const pred = user.predictions[match.id];
      if (pred && pred.home !== '' && pred.away !== '') {
        predictedCount++;
        if (match.actualHome !== null && match.actualAway !== null) {
          const points = calculateMatchPoints(pred, match);
          if (points === 3) exacts++;
          else if (points === 1) outcomes++;
          else missed++;
        }
      }
    });

    return { exacts, outcomes, missed, predictedCount, totalMatches: matches.length };
  };

  // --- INICIO DE SESIÓN ---
  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      triggerNotification('Ingresa tu correo y contraseña.', 'error');
      return;
    }

    const foundUser = users.find(u => u.email.toLowerCase() === loginEmail.toLowerCase());
    
    if (!foundUser) {
      triggerNotification('El correo ingresado no está registrado.', 'error');
      return;
    }

    if (foundUser.password !== loginPassword) {
      triggerNotification('Contraseña incorrecta. Inténtalo de nuevo.', 'error');
      return;
    }

    setCurrentUser(foundUser);
    setLoginEmail('');
    setLoginPassword('');
    setActiveTab('dashboard');
    triggerNotification(`¡Bienvenido de nuevo, ${foundUser.name}!`);
  };

  // --- REGISTRO DE NUEVO USUARIO ---
  const handleRegister = (e) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPassword) {
      triggerNotification('Por favor, rellena todos los campos del formulario.', 'error');
      return;
    }

    const emailExists = users.some(u => u.email.toLowerCase() === regEmail.toLowerCase());
    if (emailExists) {
      triggerNotification('Este correo corporativo ya se encuentra registrado.', 'error');
      return;
    }

    if (regPassword.length < 5) {
      triggerNotification('La contraseña debe tener al menos 5 caracteres.', 'error');
      return;
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: regName,
      email: regEmail,
      password: regPassword,
      isAdmin: regEmail.toLowerCase() === 'admin@empresa.com', // Automatizar admin para pruebas
      predictions: {}
    };

    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    setRegName('');
    setRegEmail('');
    setRegPassword('');
    setActiveTab('dashboard');
    triggerNotification(`¡Cuenta creada con éxito! Bienvenido ${regName}`);
  };

  // --- CERRAR SESIÓN ---
  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('dashboard'); // Se asegura de regresar al Dashboard al cerrar sesión
    triggerNotification('Sesión cerrada correctamente.');
  };

  // --- Acciones de Administrador: Cargar Resultados ---
  const handleUpdateActualScore = (matchId, field, value) => {
    setMatches(prevMatches =>
      prevMatches.map(m => {
        if (m.id === matchId) {
          const val = value === '' ? null : parseInt(value);
          return { ...m, [field]: val };
        }
        return m;
      })
    );
  };

  // --- Acciones de Administrador: Agregar Partido Nuevo ---
  const handleAddMatch = (e) => {
    e.preventDefault();
    if (!newMatchHome || !newMatchAway) {
      triggerNotification('Ingresa los nombres de ambos países.', 'error');
      return;
    }

    // Calcular el ID máximo para evitar colisiones
    const nextId = matches.length > 0 ? Math.max(...matches.map(m => m.id)) + 1 : 1;

    const newMatchObj = {
      id: nextId,
      group: newMatchGroup,
      date: newMatchDate || 'Por definir',
      time: newMatchTime || 'Por definir',
      stadium: newMatchStadium || 'Estadio por definir',
      home: newMatchHome,
      homeFlag: newMatchHomeFlag,
      away: newMatchAway,
      awayFlag: newMatchAwayFlag,
      actualHome: null,
      actualAway: null
    };

    setMatches(prev => [...prev, newMatchObj]);
    
    // Limpiar formulario
    setNewMatchHome('');
    setNewMatchAway('');
    setNewMatchDate('');
    setNewMatchTime('');
    setNewMatchStadium('');
    setNewMatchHomeFlag('🏳️');
    setNewMatchAwayFlag('🏳️');

    triggerNotification(`⚽ ¡Partido agregado! ${newMatchHome} vs ${newMatchAway} (${newMatchGroup})`);
  };

  // --- Acciones de Administrador: Elimar Partido ---
  const handleDeleteMatch = (matchId) => {
    const confirmation = window.confirm('¿Seguro que deseas eliminar este partido? Se perderán las predicciones asociadas.');
    if (!confirmation) return;

    setMatches(prev => prev.filter(m => m.id !== matchId));
    triggerNotification('Partido eliminado correctamente del fixture.', 'error');
  };

  // --- Acciones del Empleado (Actualizar Pronóstico) ---
  const handleUpdatePrediction = (matchId, field, value) => {
    if (!currentUser) return;
    
    // 1. Actualizar en el listado global de usuarios
    const updatedUsers = users.map(u => {
      if (u.id === currentUser.id) {
        const updatedPred = { ...u.predictions };
        if (!updatedPred[matchId]) {
          updatedPred[matchId] = { home: '', away: '' };
        }
        updatedPred[matchId][field] = value === '' ? '' : parseInt(value);
        return { ...u, predictions: updatedPred };
      }
      return u;
    });

    setUsers(updatedUsers);

    // 2. Actualizar la referencia del currentUser para renderizar inmediatamente
    const currentUpdated = updatedUsers.find(u => u.id === currentUser.id);
    setCurrentUser(currentUpdated);
  };

  // --- Exportar los datos para compartir (CSV) ---
  const handleExportCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Nombre,Email,Partidos Pronosticados,Puntos Totales\n";

    users.forEach(u => {
      const stats = getUserStats(u);
      const points = getUserTotalPoints(u);
      csvContent += `"${u.name}","${u.email}",${stats.predictedCount},${points}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "citymundial_2026_Reporte.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerNotification('Reporte descargado correctamente en CSV');
  };

  // --- Limpiar predicciones simuladas o resetear ---
  const resetActualScores = () => {
    setMatches(prev => prev.map(m => ({ ...m, actualHome: null, actualAway: null })));
    triggerNotification('Se han reiniciado los resultados reales a cero (Modo Simulación).');
  };

  // --- Obtener Grupos Disponibles para Filtro de forma Dinámica ---
  const groups = ['Todos', ...new Set(matches.map(m => m.group))];

  // --- Filtrado de partidos ---
  const filteredMatches = matches.filter(match => {
    const matchesGroup = selectedGroupFilter === 'Todos' || match.group === selectedGroupFilter;
    const matchesSearch = match.home.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          match.away.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  const currentUserStats = currentUser ? getUserStats(currentUser) : null;

  // ================= RENDERIZAR VISTA DE ACCESO/AUTENTICACIÓN =================
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center p-4 font-sans relative overflow-hidden">
        {/* Luces de fondo estilo estadio */}
        <div className="absolute top-[-10%] left-[-10%] bg-emerald-500/10 w-96 h-96 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] bg-teal-500/10 w-96 h-96 rounded-full blur-[120px]"></div>

        {/* Notificaciones de la pantalla de Login */}
        {showNotification && (
          <div className={`fixed bottom-4 right-4 z-50 p-4 rounded-xl shadow-2xl border ${
            showNotification.type === 'error' 
              ? 'bg-red-900/95 border-red-500 text-red-200' 
              : 'bg-emerald-900/95 border-emerald-500 text-emerald-200'
          }`}>
            <p className="font-semibold text-sm">{showNotification.message}</p>
          </div>
        )}

        <div className="max-w-lg w-full bg-gray-850/80 backdrop-blur-md rounded-3xl border border-gray-700 p-8 shadow-2xl relative">
          
          {/* Logo y Encabezado de Welcome con el nuevo SVG Oficial */}
          <div className="text-center mb-8">
            <div className="inline-flex bg-gray-900/80 p-5 rounded-3xl shadow-2xl border border-gray-750/80 transform hover:scale-105 transition duration-300 mb-6 w-full justify-center">
              <CityMundialLogo className="w-full max-w-[280px] sm:max-w-[340px] h-auto" />
            </div>
            <p className="text-sm text-gray-400 mt-1">Plataforma Oficial de Quiniela Corporativa</p>
          </div>

          {/* Selector de Pestaña de Acceso */}
          <div className="bg-gray-800 p-1 rounded-xl flex mb-6 border border-gray-755">
            <button
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                authMode === 'login' ? 'bg-emerald-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              Iniciar Sesión
            </button>
            <button
              onClick={() => setAuthMode('register')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                authMode === 'register' ? 'bg-emerald-600 text-white shadow-md' : 'text-gray-400 hover:text-white'
              }`}
            >
              Registrarse
            </button>
          </div>

          {/* MODO INICIAR SESIÓN */}
          {authMode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="text-xs text-gray-400 block mb-1 font-semibold">Correo de la Empresa</label>
                <input
                  type="email"
                  required
                  placeholder="ej. tu.nombre@empresa.com"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="text-xs text-gray-400 block mb-1 font-semibold">Contraseña</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition duration-200 mt-6 text-sm"
              >
                Acceder a la Quiniela
              </button>
            </form>
          ) : (
            /* MODO REGISTRARSE */
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="text-xs text-gray-400 block mb-1 font-semibold">Nombre y Apellido</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Juan Pérez"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="text-xs text-gray-400 block mb-1 font-semibold">Correo de la Empresa</label>
                <input
                  type="email"
                  required
                  placeholder="ej. juan.perez@empresa.com"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="text-xs text-gray-400 block mb-1 font-semibold">Crear Contraseña</label>
                <input
                  type="password"
                  required
                  minLength={5}
                  placeholder="Mínimo 5 caracteres"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition duration-200 mt-6 text-sm"
              >
                Crear mi Cuenta
              </button>
            </form>
          )}

          <div className="text-center mt-6 text-[11px] text-gray-500">
            Quiniela citymundial 2026™
          </div>
        </div>
      </div>
    );
  }

  // ================= VISTA PRINCIPAL (UNA VEZ LOGUEADO) =================
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col font-sans">
      
      {/* Notificaciones */}
      {showNotification && (
        <div className={`fixed bottom-4 right-4 z-50 p-4 rounded-xl shadow-2xl transition-all flex items-center gap-3 border ${
          showNotification.type === 'error' 
            ? 'bg-red-900/90 border-red-500 text-red-200' 
            : 'bg-emerald-900/90 border-emerald-500 text-emerald-200'
        }`}>
          <span>
            {showNotification.type === 'error' ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            )}
          </span>
          <p className="font-medium text-sm">{showNotification.message}</p>
        </div>
      )}

      {/* Cabecera Principal con el Logo Oficial */}
      <header className="bg-gradient-to-r from-emerald-800 via-teal-900 to-cyan-950 border-b border-teal-700 p-4 lg:p-6 shadow-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Nuevo Logotipo Responsivo */}
            <div className="bg-gray-950/40 p-3.5 rounded-2xl border border-teal-700/50 shadow-inner flex items-center justify-center">
              <CityMundialLogo className="w-48 sm:w-56 md:w-64 h-auto" />
            </div>
            <div className="text-center sm:text-left">
              <span className="text-teal-200 text-xs uppercase tracking-widest font-bold">Torneo Corporativo Oficial</span>
              <p className="text-gray-300 text-[10px] md:text-xs">Canadá, EE. UU. & México 2026</p>
            </div>
          </div>

          {/* Información del Usuario Activo y Salir */}
          <div className="flex items-center gap-4 bg-emerald-950/60 p-2 pl-4 pr-3 rounded-2xl border border-emerald-800">
            <div className="text-left">
              <span className="text-xs text-emerald-300 font-bold block uppercase tracking-wide">Sesión iniciada</span>
              <span className="text-sm font-black text-white block">{currentUser.name}</span>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-900/40 hover:bg-red-900/80 text-red-200 text-xs font-bold px-3 py-2 rounded-xl border border-red-500/30 transition duration-150"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      {/* Menú de Navegación de Pestañas */}
      <nav className="bg-gray-800 border-b border-gray-700 py-1 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 flex space-x-2 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
              activeTab === 'dashboard' ? 'bg-emerald-700 text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
            Mi Panel
          </button>
          <button
            onClick={() => setActiveTab('predictions')}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
              activeTab === 'predictions' ? 'bg-emerald-700 text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
            Mis Pronósticos
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
              activeTab === 'leaderboard' ? 'bg-emerald-700 text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
            Tabla de Posiciones
          </button>
          
          {/* EL BOTÓN DE CONSOLA ADMIN SÓLO SE MUESTRA SI EL USUARIO TIENE ROL ADMINISTRADOR (isAdmin === true) */}
          {currentUser.isAdmin && (
            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
                activeTab === 'admin' ? 'bg-amber-600 text-white shadow-md' : 'text-amber-400 hover:text-white hover:bg-gray-700'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              Consola Admin 👑
            </button>
          )}

          <button
            onClick={() => setActiveTab('rules')}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg transition-all whitespace-nowrap ${
              activeTab === 'rules' ? 'bg-emerald-700 text-white shadow-md' : 'text-gray-400 hover:text-white hover:bg-gray-700'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            Reglamento
          </button>
        </div>
      </nav>

      {/* Contenido Principal */}
      <main className="flex-grow max-w-7xl w-full mx-auto p-4 lg:p-6">
        
        {/* ================= PESTAÑA 1: MI PANEL (DASHBOARD) ================= */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            
            {/* Resumen del Empleado */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-6 border border-gray-700 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-teal-500/10 w-64 h-64 rounded-full blur-3xl -z-10"></div>
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <span className="bg-emerald-400/10 text-emerald-400 text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border border-emerald-400/20">
                    Hola, {currentUser.name} 👋 {currentUser.isAdmin && '• Administrador'}
                  </span>
                  <h2 className="text-3xl font-extrabold mt-3 text-white">Estado de tu Quiniela</h2>
                  <p className="text-gray-400 text-sm mt-1">Completa tus marcadores de la fase de grupos y compite contra tus colegas.</p>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <div className="bg-gray-800/80 backdrop-blur border border-gray-700 rounded-2xl p-4 text-center min-w-[110px] shadow-md">
                    <span className="text-xs text-gray-400 block uppercase">Puntaje</span>
                    <span className="text-3xl font-black text-amber-400">{getUserTotalPoints(currentUser)}</span>
                    <span className="text-[10px] text-gray-500 block mt-1">Puntos reales</span>
                  </div>
                  <div className="bg-gray-800/80 backdrop-blur border border-gray-700 rounded-2xl p-4 text-center min-w-[110px] shadow-md">
                    <span className="text-xs text-gray-400 block uppercase">Pronósticos</span>
                    <span className="text-3xl font-black text-emerald-400">{currentUserStats.predictedCount}</span>
                    <span className="text-[10px] text-gray-500 block mt-1">De {currentUserStats.totalMatches} partidos</span>
                  </div>
                  <div className="bg-gray-800/80 backdrop-blur border border-gray-700 rounded-2xl p-4 text-center min-w-[110px] shadow-md">
                    <span className="text-xs text-gray-400 block uppercase">Marcador Exacto</span>
                    <span className="text-3xl font-black text-cyan-400">{currentUserStats.exacts}</span>
                    <span className="text-[10px] text-gray-500 block mt-1">3 pts cada uno</span>
                  </div>
                </div>
              </div>

              {/* Barra de progreso de pronósticos */}
              <div className="mt-6 pt-6 border-t border-gray-700/60">
                <div className="flex justify-between text-xs text-gray-400 mb-2">
                  <span>Progreso de tus predicciones</span>
                  <span className="font-bold text-teal-400">
                    {Math.round((currentUserStats.predictedCount / currentUserStats.totalMatches) * 105) > 100 ? 100 : Math.round((currentUserStats.predictedCount / currentUserStats.totalMatches) * 100)}% Completado
                  </span>
                </div>
                <div className="w-full bg-gray-750 rounded-full h-3 overflow-hidden border border-gray-700">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500"
                    style={{ width: `${(currentUserStats.predictedCount / currentUserStats.totalMatches) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Accesos rápidos y Rankings (Sección optimizada sin creación de colega) */}
            <div className="w-full">
              
              {/* Tabla Resumida de Posiciones */}
              <div className="bg-gray-800 rounded-2xl p-5 border border-gray-700 shadow-lg w-full">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                    Líderes de la Empresa
                  </h3>
                  <button
                    onClick={() => setActiveTab('leaderboard')}
                    className="text-xs text-emerald-400 hover:underline font-bold"
                  >
                    Ver tabla completa →
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-gray-700 text-gray-400 text-xs">
                        <th className="py-2">Pos.</th>
                        <th className="py-2">Colaborador</th>
                        <th className="py-2 text-center">Pronósticos</th>
                        <th className="py-2 text-right">Puntos Totales</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700/50">
                      {users
                        .map(u => ({ ...u, totalPts: getUserTotalPoints(u), stats: getUserStats(u) }))
                        .sort((a, b) => b.totalPts - a.totalPts)
                        .slice(0, 5) // Muestra el top 5
                        .map((user, idx) => (
                          <tr key={user.id} className={`${user.id === currentUser.id ? 'bg-emerald-950/40' : ''}`}>
                            <td className="py-3 font-bold">
                              {idx === 0 ? '🏆 1°' : idx === 1 ? '🥈 2°' : idx === 2 ? '🥉 3°' : `${idx + 1}°`}
                            </td>
                            <td className="py-3">
                              <span className="font-semibold block text-white">{user.name}</span>
                              <span className="text-xs text-gray-500 block">{user.email}</span>
                            </td>
                            <td className="py-3 text-center text-gray-300">
                              {user.stats.predictedCount} / {user.stats.totalMatches}
                            </td>
                            <td className="py-3 text-right font-extrabold text-amber-300">
                              {user.totalPts} pts
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>

            {/* Banner Informativo y Botones de Reportes */}
            <div className="bg-gradient-to-r from-teal-900/60 to-gray-800 rounded-2xl p-6 border border-teal-800 flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h4 className="font-bold text-white text-base">¿Deseas compartir los resultados con Recursos Humanos?</h4>
                <p className="text-xs text-gray-400 mt-1">Puedes exportar toda la base de datos de los competidores, puntajes y predicciones en un formato de Excel (CSV).</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleExportCSV}
                  className="bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs py-2.5 px-5 rounded-xl shadow-lg transition flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  Exportar Reporte (CSV)
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ================= PESTAÑA 2: MIS PRONÓSTICOS ================= */}
        {activeTab === 'predictions' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gray-850 p-4 rounded-2xl border border-gray-700">
              <div>
                <h2 className="text-xl font-bold text-white">Completa tus Pronósticos</h2>
                <p className="text-xs text-gray-400 mt-0.5">Introduce tu marcador estimado para cada encuentro de la copa.</p>
              </div>
              
              {/* Filtros de Partidos */}
              <div className="flex flex-wrap gap-2 w-full md:w-auto">
                <div className="relative flex-grow md:flex-grow-0">
                  <input
                    type="text"
                    placeholder="Buscar país..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-gray-800 border border-gray-700 rounded-lg py-1.5 px-3 pl-8 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 w-full md:w-48"
                  />
                  <svg className="w-3.5 h-3.5 text-gray-500 absolute left-2.5 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
                
                <select
                  value={selectedGroupFilter}
                  onChange={(e) => setSelectedGroupFilter(e.target.value)}
                  className="bg-gray-800 border border-gray-700 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {groups.map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Listado de Partidos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredMatches.map(match => {
                const pred = currentUser.predictions[match.id] || { home: '', away: '' };
                const pointsEarned = match.actualHome !== null && match.actualAway !== null 
                  ? calculateMatchPoints(pred, match) 
                  : null;

                return (
                  <div key={match.id} className="bg-gray-855 rounded-2xl border border-gray-750 shadow-md p-4 hover:border-emerald-600/50 transition">
                    
                    {/* Encabezado del Partido */}
                    <div className="flex justify-between items-center text-xs text-gray-400 mb-3 pb-2 border-b border-gray-800">
                      <span className="font-bold text-teal-400">{match.group}</span>
                      <span className="text-gray-500">{match.date} {match.time && `• ${match.time}`}</span>
                    </div>

                    {/* Contenedor de Enfrentamiento */}
                    <div className="flex justify-between items-center gap-3 my-4">
                      {/* Local */}
                      <div className="flex flex-col items-center flex-1">
                        <span className="text-3xl mb-1">{match.homeFlag}</span>
                        <span className="text-sm font-bold text-center text-white line-clamp-1">{match.home}</span>
                        <input
                          type="number"
                          min="0"
                          max="20"
                          placeholder="-"
                          value={pred.home}
                          onChange={(e) => handleUpdatePrediction(match.id, 'home', e.target.value)}
                          className="w-14 bg-gray-800 border-2 border-gray-750 hover:border-emerald-500 focus:border-emerald-500 text-center rounded-xl py-1.5 text-lg font-black text-white focus:outline-none mt-2 transition"
                        />
                      </div>

                      {/* VS */}
                      <div className="flex flex-col items-center">
                        <span className="text-[10px] uppercase font-black tracking-widest text-gray-600">VS</span>
                        {/* Resultado Real si ya existe */}
                        {match.actualHome !== null && match.actualAway !== null ? (
                          <div className="mt-1 bg-amber-400/15 border border-amber-400/30 text-amber-300 text-[10px] font-extrabold px-2 py-0.5 rounded-md mt-2">
                            Real: {match.actualHome} - {match.actualAway}
                          </div>
                        ) : (
                          <div className="text-[10px] text-gray-500 italic mt-2">Pendiente</div>
                        )}
                      </div>

                      {/* Visitante */}
                      <div className="flex flex-col items-center flex-1">
                        <span className="text-3xl mb-1">{match.awayFlag}</span>
                        <span className="text-sm font-bold text-center text-white line-clamp-1">{match.away}</span>
                        <input
                          type="number"
                          min="0"
                          max="20"
                          placeholder="-"
                          value={pred.away}
                          onChange={(e) => handleUpdatePrediction(match.id, 'away', e.target.value)}
                          className="w-14 bg-gray-800 border-2 border-gray-750 hover:border-emerald-500 focus:border-emerald-500 text-center rounded-xl py-1.5 text-lg font-black text-white focus:outline-none mt-2 transition"
                        />
                      </div>
                    </div>

                    {/* Ubicación y Puntaje Obtenido */}
                    <div className="flex justify-between items-center pt-2 mt-2 border-t border-gray-800/60 text-[11px] text-gray-500">
                      <span className="truncate max-w-[150px]">{match.stadium}</span>
                      
                      {/* Estado de Puntaje para este partido */}
                      {pointsEarned !== null ? (
                        <span className={`font-bold px-2 py-0.5 rounded ${
                          pointsEarned === 3 ? 'bg-emerald-500/10 text-emerald-400' :
                          pointsEarned === 1 ? 'bg-cyan-500/10 text-cyan-400' :
                          'bg-red-500/10 text-red-400'
                        }`}>
                          {pointsEarned === 3 ? '¡+3 pts Marcador Exacto!' : 
                           pointsEarned === 1 ? '+1 pt Ganador' : 
                           '0 pts No acertado'}
                        </span>
                      ) : (
                        <span className="text-emerald-400/80 font-medium">Auto-guardado 💾</span>
                      )}
                    </div>

                  </div>
                );
              })}
              
              {filteredMatches.length === 0 && (
                <div className="col-span-full bg-gray-850 text-center py-10 rounded-2xl border border-gray-750">
                  <p className="text-gray-400">No se encontraron partidos con el filtro actual.</p>
                </div>
              )}
            </div>

            <div className="flex justify-center pt-4">
              <button
                onClick={() => {
                  triggerNotification('¡Tus pronósticos se han guardado con éxito!');
                  setActiveTab('dashboard');
                }}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm py-3 px-8 rounded-xl shadow-lg transition"
              >
                Volver al Panel Principal
              </button>
            </div>
          </div>
        )}

        {/* ================= PESTAÑA 3: TABLA DE POSICIONES ================= */}
        {activeTab === 'leaderboard' && (
          <div className="space-y-6">
            <div className="bg-gray-850 p-6 rounded-3xl border border-gray-700 shadow-xl">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                    <span className="text-3xl">🏅</span> Tabla General de la Empresa
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Clasificación general en vivo de todos los colaboradores registrados en el sistema.
                  </p>
                </div>
                
                <button
                  onClick={handleExportCSV}
                  className="bg-gray-850 hover:bg-gray-700 text-gray-300 font-bold text-xs py-2 px-4 rounded-xl border border-gray-700 transition flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  Descargar Excel
                </button>
              </div>

              {/* Tabla de Rankings */}
              <div className="overflow-x-auto rounded-xl border border-gray-750">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-800 text-gray-400 text-xs uppercase font-bold border-b border-gray-700">
                      <th className="p-4 w-16 text-center">Pos</th>
                      <th className="p-4">Colaborador</th>
                      <th className="p-4 text-center">Pronosticados</th>
                      <th className="p-4 text-center">Acertado Exacto (+3)</th>
                      <th className="p-4 text-center">Acertado Ganador (+1)</th>
                      <th className="p-4 text-right">Puntos Totales</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700/50">
                    {users
                      .map(u => ({
                        ...u,
                        totalPts: getUserTotalPoints(u),
                        stats: getUserStats(u)
                      }))
                      .sort((a, b) => b.totalPts - a.totalPts)
                      .map((user, idx) => {
                        const isSelf = user.id === currentUser.id;
                        return (
                          <tr key={user.id} className={`transition ${
                            isSelf ? 'bg-emerald-950/45 text-white' : 'hover:bg-gray-800/50 text-gray-300'
                          }`}>
                            <td className="p-4 text-center font-bold">
                              {idx === 0 ? (
                                <span className="bg-amber-400/20 text-amber-300 px-2.5 py-1 rounded-full text-xs font-black border border-amber-400/45">1° 🏆</span>
                              ) : idx === 1 ? (
                                <span className="bg-slate-400/20 text-slate-300 px-2.5 py-1 rounded-full text-xs font-black border border-slate-400/45">2° 🥈</span>
                              ) : idx === 2 ? (
                                <span className="bg-amber-700/20 text-amber-500 px-2.5 py-1 rounded-full text-xs font-black border border-amber-700/45">3° 🥉</span>
                              ) : (
                                `${idx + 1}°`
                              )}
                            </td>
                            <td className="p-4">
                              <div className="flex items-center gap-2">
                                <div>
                                  <span className="font-bold block">{user.name} {isSelf && <span className="ml-1.5 bg-emerald-500 text-emerald-950 text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase">Tú</span>}</span>
                                  <span className="text-xs text-gray-500 block">{user.email}</span>
                                </div>
                              </div>
                            </td>
                            <td className="p-4 text-center font-medium">
                              {user.stats.predictedCount} / {user.stats.totalMatches}
                            </td>
                            <td className="p-4 text-center font-medium text-cyan-400">
                              {user.stats.exacts}
                            </td>
                            <td className="p-4 text-center font-medium text-teal-400">
                              {user.stats.outcomes}
                            </td>
                            <td className="p-4 text-right font-black text-amber-400 text-lg">
                              {user.totalPts} <span className="text-xs font-normal text-gray-500">pts</span>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================= PESTAÑA 4: MODO ADMINISTRADOR (CONSOLA DE GESTIÓN) ================= */}
        {activeTab === 'admin' && (
          <div className="space-y-6">
            
            {/* Si no es administrador (Medida de doble seguridad si intentan acceder por código) */}
            {!currentUser.isAdmin ? (
              <div className="bg-red-950/20 border-2 border-red-500/30 rounded-3xl p-8 text-center max-w-2xl mx-auto shadow-xl">
                <span className="text-5xl block mb-4">🔒</span>
                <h2 className="text-xl font-black text-red-400 uppercase tracking-wide">Acceso Restringido</h2>
                <p className="text-sm text-gray-300 mt-2">
                  Esta consola de administración es exclusiva para los gestores autorizados del torneo.
                </p>
                <div className="bg-gray-900 border border-gray-750 p-4 rounded-2xl text-xs text-gray-400 mt-6 text-left space-y-2">
                  <p className="font-bold text-amber-300">¿Deseas probar esta pestaña?</p>
                  <p>Cierra sesión e ingresa usando las credenciales del administrador del sistema:</p>
                  <p>• 🔑 Correo: <code className="text-amber-300 font-bold">admin@empresa.com</code></p>
                  <p>• 🔑 Contraseña: <code className="text-amber-300 font-bold">admin2026</code></p>
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                  }}
                  className="mt-6 bg-red-600 hover:bg-red-500 text-white font-bold text-xs py-2 px-6 rounded-xl transition shadow-lg"
                >
                  Cerrar Sesión para cambiar de Cuenta
                </button>
              </div>
            ) : (
              // Si es administrador
              <>
                <div className="bg-amber-950/30 border-2 border-amber-500/30 rounded-3xl p-6 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-amber-500/10 w-64 h-64 rounded-full blur-3xl -z-10"></div>
                  <h2 className="text-2xl font-bold text-amber-300 flex items-center gap-2">
                    👑 Consola de Administrador Autorizado
                  </h2>
                  <p className="text-sm text-gray-300 mt-2">
                    Gestiona el fixture oficial de <strong>citymundial 2026</strong>. Agrega nuevos partidos de fases finales o fase de grupos, elimina encuentros o ingresa los resultados en tiempo real.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      onClick={resetActualScores}
                      className="bg-red-900/40 hover:bg-red-900/60 border border-red-500 text-red-200 font-bold text-xs py-2 px-4 rounded-xl transition"
                    >
                      Reiniciar Marcadores Reales
                    </button>
                  </div>
                </div>

                {/* --- SECCIÓN: CREACIÓN DE PARTIDOS --- */}
                <div className="bg-gray-850 p-6 rounded-3xl border border-gray-700 shadow-lg space-y-6">
                  <div className="border-b border-gray-750 pb-4">
                    <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2">
                      <span>➕</span> Agregar Nuevo Partido (Fases de Grupo & Finales)
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">Crea nuevos encuentros para octavos de final, cuartos, semifinales y finales a medida que se definan los equipos.</p>
                  </div>

                  <form onSubmit={handleAddMatch} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Fase / Grupo */}
                      <div>
                        <label className="text-xs text-gray-400 block mb-1 font-semibold">Fase o Grupo del Partido</label>
                        <select
                          value={newMatchGroup}
                          onChange={(e) => setNewMatchGroup(e.target.value)}
                          className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:ring-2 focus:ring-emerald-500"
                        >
                          {STAGE_PRESETS.map((stage) => (
                            <option key={stage} value={stage}>{stage}</option>
                          ))}
                        </select>
                      </div>

                      {/* Fecha */}
                      <div>
                        <label className="text-xs text-gray-400 block mb-1 font-semibold">Fecha del Partido</label>
                        <input
                          type="text"
                          placeholder="Ej. 28 de Junio, 2026"
                          value={newMatchDate}
                          onChange={(e) => setNewMatchDate(e.target.value)}
                          className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>

                      {/* Hora / Estadio */}
                      <div>
                        <label className="text-xs text-gray-400 block mb-1 font-semibold">Hora y Sede</label>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            placeholder="16:00"
                            value={newMatchTime}
                            onChange={(e) => setNewMatchTime(e.target.value)}
                            className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:ring-2 focus:ring-emerald-500"
                          />
                          <input
                            type="text"
                            placeholder="Estadio"
                            value={newMatchStadium}
                            onChange={(e) => setNewMatchStadium(e.target.value)}
                            className="w-full bg-gray-900 border border-gray-700 rounded-xl p-2.5 text-sm text-white focus:ring-2 focus:ring-emerald-500"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Equipos */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-900/60 p-4 rounded-2xl border border-gray-800">
                      
                      {/* Equipo Local */}
                      <div className="space-y-2">
                        <span className="text-xs text-emerald-400 font-bold tracking-wide uppercase">Equipo Local</span>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="País Local"
                            value={newMatchHome}
                            onChange={(e) => setNewMatchHome(e.target.value)}
                            className="flex-grow bg-gray-900 border border-gray-700 rounded-xl p-2 text-sm text-white focus:ring-2 focus:ring-emerald-500"
                          />
                          <input
                            type="text"
                            placeholder="Emoji Bandera"
                            value={newMatchHomeFlag}
                            onChange={(e) => setNewMatchHomeFlag(e.target.value)}
                            className="w-16 bg-gray-900 border border-gray-700 rounded-xl p-2 text-center text-sm text-white focus:ring-2 focus:ring-emerald-500"
                          />
                        </div>
                        {/* Preset Buttons */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          <span className="text-[10px] text-gray-500 self-center mr-1">Rápido:</span>
                          {TEAM_PRESETS.slice(0, 12).map((team) => (
                            <button
                              key={`home-${team.name}`}
                              type="button"
                              onClick={() => {
                                setNewMatchHome(team.name);
                                setNewMatchHomeFlag(team.flag);
                              }}
                              className="text-[11px] bg-gray-800 hover:bg-gray-700 text-gray-300 px-2 py-0.5 rounded-md border border-gray-700 transition"
                            >
                              {team.flag} {team.name}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Equipo Visitante */}
                      <div className="space-y-2">
                        <span className="text-xs text-cyan-400 font-bold tracking-wide uppercase">Equipo Visitante</span>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="País Visitante"
                            value={newMatchAway}
                            onChange={(e) => setNewMatchAway(e.target.value)}
                            className="flex-grow bg-gray-900 border border-gray-700 rounded-xl p-2 text-sm text-white focus:ring-2 focus:ring-emerald-500"
                          />
                          <input
                            type="text"
                            placeholder="Emoji Bandera"
                            value={newMatchAwayFlag}
                            onChange={(e) => setNewMatchAwayFlag(e.target.value)}
                            className="w-16 bg-gray-900 border border-gray-700 rounded-xl p-2 text-center text-sm text-white focus:ring-2 focus:ring-emerald-500"
                          />
                        </div>
                        {/* Preset Buttons */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          <span className="text-[10px] text-gray-500 self-center mr-1">Rápido:</span>
                          {TEAM_PRESETS.slice(0, 12).map((team) => (
                            <button
                              key={`away-${team.name}`}
                              type="button"
                              onClick={() => {
                                setNewMatchAway(team.name);
                                setNewMatchAwayFlag(team.flag);
                              }}
                              className="text-[11px] bg-gray-800 hover:bg-gray-700 text-gray-300 px-2 py-0.5 rounded-md border border-gray-700 transition"
                            >
                              {team.flag} {team.name}
                            </button>
                          ))}
                        </div>
                      </div>

                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2.5 px-6 rounded-xl shadow-md transition flex items-center gap-2"
                      >
                        <span>⚽</span> Guardar y Crear Partido
                      </button>
                    </div>
                  </form>
                </div>

                {/* Listado de partidos para Administrar */}
                <div className="bg-gray-850 p-6 rounded-3xl border border-gray-700 shadow-lg">
                  <h3 className="text-lg font-bold text-white mb-4">Ingresar Resultados Reales de los Partidos</h3>
                  
                  <div className="space-y-3">
                    {matches.map(match => (
                      <div key={match.id} className="bg-gray-800 border border-gray-700 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                        
                        <div className="flex flex-col md:items-start text-center md:text-left">
                          <span className="text-xs text-emerald-400 font-bold">{match.group}</span>
                          <span className="text-xs text-gray-500">{match.date} {match.time && `• ${match.time}`} • {match.stadium}</span>
                        </div>

                        {/* Formulario de entrada de goles reales */}
                        <div className="flex items-center gap-4 bg-gray-900 px-6 py-2.5 rounded-2xl border border-gray-750">
                          {/* Local */}
                          <div className="flex items-center gap-2">
                            <span className="text-xl">{match.homeFlag}</span>
                            <span className="text-sm font-bold text-white">{match.home}</span>
                            <input
                              type="number"
                              min="0"
                              placeholder="-"
                              value={match.actualHome === null ? '' : match.actualHome}
                              onChange={(e) => handleUpdateActualScore(match.id, 'actualHome', e.target.value)}
                              className="w-12 bg-gray-800 border border-gray-750 text-center rounded-lg py-1 text-sm font-black text-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400"
                            />
                          </div>

                          <span className="text-xs text-gray-600 font-black">VS</span>

                          {/* Visitante */}
                          <div className="flex items-center gap-2">
                            <input
                              type="number"
                              min="0"
                              placeholder="-"
                              value={match.actualAway === null ? '' : match.actualAway}
                              onChange={(e) => handleUpdateActualScore(match.id, 'actualAway', e.target.value)}
                              className="w-12 bg-gray-800 border border-gray-750 text-center rounded-lg py-1 text-sm font-black text-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400"
                            />
                            <span className="text-sm font-bold text-white">{match.away}</span>
                            <span className="text-xl">{match.awayFlag}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="text-xs">
                            {match.actualHome !== null && match.actualAway !== null ? (
                              <span className="bg-amber-400/10 text-amber-300 font-bold px-2.5 py-1 rounded-full border border-amber-400/20">
                                ✓ Finalizado
                              </span>
                            ) : (
                              <span className="text-gray-500 italic">No jugado</span>
                            )}
                          </div>

                          {/* Botón para Eliminar Partido */}
                          <button
                            type="button"
                            onClick={() => handleDeleteMatch(match.id)}
                            title="Eliminar partido de la quiniela"
                            className="bg-red-950/40 hover:bg-red-900/40 text-red-400 p-2 rounded-lg border border-red-500/20 transition"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>

                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* ================= PESTAÑA 5: REGLAMENTO DEL TORNEO ================= */}
        {activeTab === 'rules' && (
          <div className="bg-gray-850 p-6 rounded-3xl border border-gray-700 shadow-xl space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Reglamento Oficial de la Quiniela</h2>
              <p className="text-sm text-gray-400">Establece bases justas para que todos los trabajadores de la empresa compitan bajo los mismos parámetros.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-800 p-5 rounded-2xl border border-gray-750">
                <h3 className="font-bold text-amber-300 text-lg mb-3 flex items-center gap-2">
                  ⚽ Sistema de Puntuación
                </h3>
                <ul className="space-y-4 text-sm text-gray-300">
                  <li className="flex gap-3">
                    <span className="bg-emerald-500 text-emerald-950 w-6 h-6 rounded-full flex items-center justify-center font-black text-xs shrink-0">3</span>
                    <div>
                      <strong className="text-white block">Acierto de Marcador Exacto</strong>
                      Si pronosticas un 2-1 y el partido real termina exactamente 2-1.
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-cyan-500 text-cyan-950 w-6 h-6 rounded-full flex items-center justify-center font-black text-xs shrink-0">1</span>
                    <div>
                      <strong className="text-white block">Acierto del Resultado (Ganador o Empate)</strong>
                      Si pronosticas un 2-1, pero el partido real termina 1-0 o 3-2 (acertaste el ganador, pero no el marcador exacto). También aplica si pronosticas un empate 1-1 y termina 2-2.
                    </div>
                  </li>
                  <li className="flex gap-3">
                    <span className="bg-red-500 text-red-950 w-6 h-6 rounded-full flex items-center justify-center font-black text-xs shrink-0">0</span>
                    <div>
                      <strong className="text-white block">Sin Puntos</strong>
                      Si no se acierta ni al ganador ni al marcador.
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-800 p-5 rounded-2xl border border-gray-750 space-y-4">
                <h3 className="font-bold text-amber-300 text-lg mb-1 flex items-center gap-2">
                  📝 Recomendaciones para la Empresa
                </h3>
                <div className="space-y-3 text-sm text-gray-300">
                  <p>
                    <strong className="text-white">1. Plazo Límite de Registro:</strong> Recomendamos exigir que los colaboradores tengan todos sus marcadores guardados al menos 1 hora antes del pitido inicial del primer partido (11 de Junio, 2026).
                  </p>
                  <p>
                    <strong className="text-white">2. Premiación Sugerida:</strong> Para incentivar el engagement corporativo, pueden asignar premios patrocinados por la empresa:
                  </p>
                  <ul className="list-disc list-inside space-y-1 pl-2 text-xs text-gray-400">
                    <li>🥇 1er Lugar: Un día libre pagado o tarjeta de regalo corporativa.</li>
                    <li>🥈 2do Lugar: Almuerzo cubierto por la empresa.</li>
                    <li>🥉 3er Lugar: Merchandising oficial del Mundial 2026.</li>
                  </ul>
                  <p>
                    <strong className="text-white">3. Monitoreo Semanal:</strong> Pueden proyectar la pestaña de "Tabla de Posiciones" los días lunes en las pantallas de la oficina para amenizar el ambiente.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Pie de Página */}
      <footer className="bg-gray-950 border-t border-gray-800 py-6 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p>© {new Date().getFullYear()} citymundial 2026 • Quiniela de la Empresa.</p>
          <p>Desarrollado para promover la integración y recreación laboral interna. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}