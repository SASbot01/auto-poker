# 🃏 Poker Assistant - Asistente de Decisiones para Poker Cash

**Poker Assistant** es una herramienta profesional que te ayuda a tomar decisiones óptimas en partidas de poker cash mediante cálculos matemáticos de Expected Value (EV), Pot Odds y gestión de bankroll.

![Poker Assistant Interface](docs/interface.png)

## 🎯 ¿Para quién es esta herramienta?

- **Principiantes**: Aprende a tomar decisiones basadas en matemáticas, no en intuición
- **Jugadores intermedios**: Mejora tu juego con análisis de EV en tiempo real
- **Estudiantes de poker**: Entiende los conceptos de equity, pot odds y sizing
- **Jugadores de cash**: Gestiona tu bankroll con límites automáticos de stop loss/win

## 📋 Características

✅ **Cálculos automáticos de EV** (Fold, Call, Raise)  
✅ **Modo Rápido**: Selecciona categorías de manos predefinidas  
✅ **Modo Manual**: Introduce tu propia equity calculada  
✅ **Bet Sizing inteligente** con cap del 1% de tu bankroll  
✅ **Alertas de Stop Loss y Stop Win** automáticas  
✅ **Historial completo** de todas tus manos  
✅ **Base de datos SQLite** para persistencia de datos  

---

## 🚀 Instalación Rápida

### Requisitos previos
- Node.js v16 o superior ([Descargar aquí](https://nodejs.org/))
- Un navegador web moderno (Chrome, Firefox, Edge)

### Paso 1: Descargar el proyecto

```bash
git clone https://github.com/SASbot01/auto-poker.git
cd auto-poker
```

### Paso 2: Instalar dependencias

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd ../frontend
npm install
```

### Paso 3: Iniciar la aplicación

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Deberías ver: `Backend on http://localhost:8080`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Deberías ver: `Local: http://localhost:5173`

### Paso 4: Abrir en el navegador

Abre tu navegador y ve a: **http://localhost:5173**

---

## 📖 Guía de Uso Completa

### 1️⃣ Crear una Sesión

Cuando abres la aplicación por primera vez, verás el panel **"Crear sesión"**.

#### ¿Qué es una sesión?
Una sesión representa una partida de poker cash. Aquí defines:
- Cuánto dinero tienes (bankroll)
- Qué límites juegas (big blind)
- Cuándo debes parar (stop loss/win)

#### Configuración recomendada para principiantes:

| Campo | Valor Recomendado | Explicación |
|-------|-------------------|-------------|
| **Banca inicial (€)** | 200€ | Tu dinero disponible para jugar |
| **Big Blind (€)** | 0.50€ | El límite de la mesa (0.25€/0.50€) |
| **Cap por mano (%)** | 0.01 (1%) | Máximo que arriesgas por mano = 2€ |
| **Stop Loss (buy-ins)** | 3 | Parar si pierdes 150€ (3 × 50€) |
| **Stop Win (buy-ins)** | 5 | Parar si ganas 250€ (5 × 50€) |

> **💡 Nota**: Un "buy-in" = 100 × Big Blind. Si BB = 0.50€, entonces 1 buy-in = 50€

#### ¿Cómo configurar tu sesión?

1. **Banca inicial**: Introduce el dinero que tienes disponible (ej: 200€)
2. **Big Blind**: Introduce el BB de tu mesa (ej: 0.50€ para mesas 0.25€/0.50€)
3. **Cap por mano**: Deja 0.01 (1%) - Esto significa que nunca arriesgarás más de 2€ en una sola mano
4. **Stop Loss**: Deja 3 - Si pierdes 150€, la app te avisará que pares
5. **Stop Win**: Deja 5 - Si ganas 250€, la app te recomendará parar

Haz clic en **"Crear"** y tu sesión estará lista.

---

### 2️⃣ Introducir una Mano

Ahora que tienes una sesión activa, puedes empezar a analizar manos.

#### Panel "Entrada de mano"

Este es el formulario donde introduces la información de la mano actual.

#### Campos básicos:

| Campo | Descripción | Ejemplo |
|-------|-------------|---------|
| **Nº mano** | Número de la mano (auto-incrementa) | 1, 2, 3... |
| **Posición** | Tu posición en la mesa | BTN, CO, MP, UTG, SB, BB |
| **Cartas héroe** | Tus dos cartas | `Ah Kh` (As y Rey de corazones) |
| **Board** | Cartas comunitarias | `Kd 7h 2c` (flop), `Kd 7h 2c 9s` (turn) |
| **Bote (€)** | Dinero total en el bote | 5.00 |
| **Para pagar (€)** | Cuánto debes pagar para continuar | 2.00 |
| **Raise total (€)** | Cuánto arriesgarías si subes | 6.00 |
| **Fold Equity (0..1)** | Probabilidad de que el rival se retire | 0.30 (30%) |

#### 🎯 Modo Equity: La clave del sistema

Tienes dos opciones para indicar qué tan buena es tu mano:

##### **Opción A: Modo Rápido (Recomendado para principiantes)**

Selecciona **"Rápido (categoría)"** y elige tu situación:

**Preflop (antes del flop):**
- **Premium** (65%): AA, KK, QQ, AKs
- **Fuerte** (58%): JJ, TT, AQs, AKo
- **Media** (52%): 99-66, AJs, KQs
- **Especulativa** (47%): Suited connectors (ej: 8♥7♥)
- **Débil** (40%): Manos marginales

**Postflop (después del flop):**
- **Nuts** (92%): La mejor mano posible
- **Set** (80%): Trío (ej: tienes 88 y sale 8 en el flop)
- **Overpair** (64%): Pareja superior al board (ej: tienes KK y el flop es J-7-2)
- **Top pair buen kicker** (56%): Pareja con la carta más alta del board

**Proyectos (draws):**
- **Combo draw** (45%): Flush draw + escalera
- **Flush draw** (36%): 4 cartas del mismo palo (9 outs)
- **OESD** (32%): Escalera abierta (8 outs)
- **Gutshot** (18%): Escalera cerrada (4 outs)

##### **Opción B: Modo Manual**

Si usas un calculador de equity externo (como Equilab o PokerStove), selecciona **"Manual"** e introduce el valor exacto (ej: 0.58 para 58%).

---

### 3️⃣ Entender la Decisión

Después de hacer clic en **"Calcular y guardar"**, el panel **"Decisión"** te mostrará:

#### Acción Recomendada

- 🟢 **RAISE** (verde): Debes subir - tu mano tiene valor
- 🟡 **CALL** (amarillo): Paga - tienes equity suficiente
- 🔴 **FOLD** (rojo): Retírate - no tienes equity para continuar

#### Información adicional:

- **Pot Odds**: Porcentaje del bote que debes pagar (ej: 20%)
- **Apuesta sugerida**: Cuánto deberías apostar si subes (ej: 3.75€)
- **EV(Fold)**: Siempre 0€ (no ganas ni pierdes)
- **EV(Call)**: Ganancia esperada si pagas (ej: +1.24€)
- **EV(Raise)**: Ganancia esperada si subes (ej: +2.26€)

> **💡 La app siempre recomienda la acción con mayor EV**

#### Ejemplo práctico:

```
Situación:
- Tienes: Ah Kh (As-Rey suited)
- Board: Kd 7h 2c (top pair, buen kicker)
- Bote: 10€
- Para pagar: 2€
- Categoría: "Top pair buen kicker" (56% equity)

Resultado:
✅ RAISE
Pot Odds: 16.7%
Apuesta sugerida: 5.00€
EV(Fold): 0.00€
EV(Call): +2.80€
EV(Raise): +4.50€ ⬅️ Mejor opción
```

---

### 4️⃣ Gestionar el Historial

El panel **"Historial"** muestra todas las manos que has jugado en la sesión.

#### Columnas del historial:

| Columna | Descripción |
|---------|-------------|
| **#** | Número de mano |
| **Pos** | Tu posición |
| **Hero** | Tus cartas |
| **Board** | Cartas comunitarias |
| **Pot** | Tamaño del bote |
| **Call** | Cantidad para pagar |
| **Eq** | Tu equity (%) |
| **FE** | Fold equity (%) |
| **EV Call** | Expected value de pagar |
| **EV Raise** | Expected value de subir |
| **Acción** | Recomendación (FOLD/CALL/RAISE) |
| **Apuesta** | Sizing sugerido |
| **Resultado** | Ganancia/pérdida real |
| **Banca after** | Tu bankroll después de la mano |

#### ¿Cómo registrar el resultado de una mano?

Después de que termine la mano en la mesa real:

1. **Resultado neto**: Introduce cuánto ganaste o perdiste
   - Si ganaste 8€, escribe: `8`
   - Si perdiste 5€, escribe: `-5`
   - Si hiciste fold, escribe: `0`

2. **Banca after**: Introduce tu bankroll actualizado
   - Si tenías 200€ y ganaste 8€, escribe: `208`
   - Si tenías 200€ y perdiste 5€, escribe: `195`

3. Haz clic en **"OK"** para guardar

> **💡 Tip**: La app calcula automáticamente tu P/L (profit/loss) total y te avisa si alcanzas el stop loss o stop win

---

## 🎓 Conceptos Clave para Principiantes

### ¿Qué es Equity?

**Equity** es la probabilidad de ganar la mano si se reparten todas las cartas restantes.

**Ejemplo:**
- Tienes: A♥K♥
- Rival tiene: 8♣8♦
- Tu equity preflop: ~45%

Esto significa que si jugaran esta mano 100 veces, ganarías aproximadamente 45 veces.

### ¿Qué son los Pot Odds?

**Pot Odds** es la relación entre lo que debes pagar y el tamaño del bote.

**Ejemplo:**
- Bote: 10€
- Para pagar: 2€
- Pot Odds: 2€ / (10€ + 2€) = 16.7%

**Regla simple**: Si tu equity (45%) es mayor que los pot odds (16.7%), debes pagar.

### ¿Qué es Expected Value (EV)?

**EV** es cuánto dinero esperas ganar o perder a largo plazo con una acción.

**Ejemplo:**
- EV(Call) = +2.50€ significa que si pagas 100 veces en esta situación, ganarás 250€ en promedio
- EV(Fold) = -1.00€ significa que si te retiras, pierdes 1€ (lo que ya invertiste)

**Regla de oro**: Siempre elige la acción con mayor EV.

### ¿Qué es Fold Equity?

**Fold Equity** es la probabilidad de que tu rival se retire si subes.

**Ejemplo:**
- Si crees que tu rival se retirará el 30% de las veces, usa: `0.30`
- Si es un rival muy tight (conservador), usa: `0.40` o más
- Si es un calling station (paga todo), usa: `0.10` o menos

---

## 🛡️ Gestión de Bankroll

### Stop Loss (Límite de pérdidas)

La app te avisará cuando alcances tu límite de pérdidas.

**Ejemplo:**
- Banca inicial: 200€
- Stop Loss: 3 buy-ins = 150€
- Si llegas a 50€ de pérdida, verás: 🔴 **"STOP LOSS alcanzado: parar sesión"**

**¿Por qué es importante?**
Evita que pierdas todo tu bankroll en una mala racha. La disciplina es clave en poker.

### Stop Win (Límite de ganancias)

La app te recomendará parar cuando alcances tu objetivo de ganancias.

**Ejemplo:**
- Banca inicial: 200€
- Stop Win: 5 buy-ins = 250€
- Si llegas a +250€, verás: 🟢 **"STOP WIN alcanzado: recomendado parar"**

**¿Por qué es importante?**
Asegura tus ganancias antes de que una mala racha las elimine.

### Cap por mano (1%)

La app limita automáticamente tus apuestas al 1% de tu bankroll.

**Ejemplo:**
- Bankroll: 200€
- Cap: 1% = 2€
- Aunque el sizing óptimo sea 5€, la app te sugerirá máximo 2€

**¿Por qué es importante?**
Protege tu bankroll de la varianza. Nunca arriesgas demasiado en una sola mano.

---

## 📊 Ejemplo Completo de Uso

### Situación:
Estás jugando en una mesa 0.25€/0.50€ con 200€ de bankroll.

### Mano #1:

1. **Recibes**: A♠K♠ en posición BTN
2. **Acción preflop**: Un rival sube a 1.50€, bote = 2€
3. **Introduces en la app**:
   - Posición: BTN
   - Cartas: `As Ks`
   - Board: (vacío, es preflop)
   - Bote: 2.00
   - Para pagar: 1.50
   - Raise total: 4.50
   - Fold Equity: 0.25 (crees que se retirará 25% de las veces)
   - Modo: Rápido → Categoría: **Premium**

4. **La app recomienda**: 🟢 **RAISE** - Apuesta sugerida: 1.50€
   - EV(Raise): +2.80€

5. **Decides**: Subir a 4.50€ (3x raise)

6. **Resultado**: El rival paga, ves el flop

### Mano #1 (continuación - Flop):

1. **Flop**: K♥ 7♦ 2♣ (top pair, top kicker!)
2. **Acción**: El rival apuesta 3€, bote = 12€
3. **Introduces en la app**:
   - Board: `Kh 7d 2c`
   - Bote: 12.00
   - Para pagar: 3.00
   - Raise total: 9.00
   - Fold Equity: 0.30
   - Modo: Rápido → Categoría: **Top pair buen kicker**

4. **La app recomienda**: 🟢 **RAISE** - Apuesta sugerida: 6.00€
   - EV(Raise): +8.50€

5. **Decides**: Subir a 9€

6. **Resultado**: El rival se retira, ganas el bote de 12€

7. **Registras en el historial**:
   - Resultado neto: `+12`
   - Banca after: `212`

¡Felicidades! Ganaste 12€ siguiendo las recomendaciones de la app.

---

## 🔧 Configuración Avanzada

### Cambiar el Big Blind por defecto

Edita `frontend/src/components/SessionCard.jsx`:

```javascript
const [form, setForm] = useState({
  bankroll_start: 200,
  big_blind: 0.50,  // <-- Cambia aquí (ej: 0.10, 0.25, 1.00)
  risk_cap_hand_pct: 0.01,
  stop_loss_bi: 3,
  stop_win_bi: 5
});
```

### Ajustar el cap por mano

Si quieres arriesgar más o menos por mano, cambia `risk_cap_hand_pct`:

- **Conservador**: 0.005 (0.5%)
- **Equilibrado**: 0.01 (1%) ← Recomendado
- **Agresivo**: 0.02 (2%)

---

## 🎯 Consejos para Maximizar el Uso

### 1. Usa el Modo Rápido al principio
No necesitas calcular equity exacta. Las categorías son suficientes para aprender.

### 2. Registra TODAS las manos
Aunque hagas fold preflop, registra la mano con resultado 0. Así tendrás estadísticas completas.

### 3. Revisa tu historial
Al final de cada sesión, revisa qué manos fueron más rentables y cuáles no.

### 4. Respeta los límites
Si la app dice STOP LOSS, para. La disciplina es más importante que las matemáticas.

### 5. Ajusta el Fold Equity
Con el tiempo, aprenderás a estimar mejor qué tan probable es que tu rival se retire.

---

## 🐛 Solución de Problemas

### El backend no inicia

**Error**: `Cannot find module 'express'`

**Solución**:
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### El frontend no conecta con el backend

**Síntoma**: No se crea la sesión al hacer clic en "Crear"

**Solución**:
1. Verifica que el backend esté corriendo: `http://localhost:8080/health`
2. Revisa la consola del navegador (F12) para errores de CORS
3. Reinicia ambos servidores

### La base de datos no guarda datos

**Solución**:
1. Cierra el backend
2. Elimina el archivo `backend/poker.db`
3. Reinicia el backend (se creará automáticamente)

---

## 📚 Recursos Adicionales

### Aprende más sobre poker:

- [PokerStrategy](https://www.pokerstrategy.com/) - Artículos y videos gratuitos
- [Upswing Poker](https://upswingpoker.com/) - Cursos avanzados
- [Run It Once](https://www.runitonce.com/) - Contenido profesional

### Calculadores de Equity:

- [Equilab](https://www.pokerstrategy.com/poker-software-tools/equilab-holdem/) - Gratuito
- [Flopzilla](https://www.flopzilla.com/) - De pago, muy completo
- [PokerStove](http://www.pokerstove.com/) - Clásico y gratuito

---

## 🤝 Contribuir

¿Encontraste un bug? ¿Tienes una idea para mejorar la app?

1. Abre un [Issue](https://github.com/SASbot01/auto-poker/issues)
2. Haz un Fork del repositorio
3. Crea una rama: `git checkout -b feature/mi-mejora`
4. Commit: `git commit -m 'Añade mi mejora'`
5. Push: `git push origin feature/mi-mejora`
6. Abre un Pull Request

---

## 📄 Licencia

MIT License - Usa, modifica y distribuye libremente.

---

## 👨‍💻 Autor

**Alejandro Silvestre Fuentes**  
📧 silvestrefuentesalejandro@gmail.com  
🐙 [GitHub](https://github.com/SASbot01)

---

## ⭐ ¿Te ha sido útil?

Si esta herramienta te ha ayudado a mejorar tu juego, considera:
- ⭐ Darle una estrella al repositorio
- 🐛 Reportar bugs o sugerir mejoras
- 📢 Compartirla con otros jugadores

---

**¡Buena suerte en las mesas! 🃏💰**
