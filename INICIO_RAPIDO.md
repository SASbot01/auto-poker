# Guía de Inicio Rápido - Poker Assistant

## ⚠️ Importante: Instalación de better-sqlite3

El backend usa `better-sqlite3`, que requiere compilación nativa. Si encuentras errores durante `npm install` en el backend, tienes dos opciones:

### Opción 1: Instalar herramientas de compilación (Recomendado)

Ejecuta como Administrador en PowerShell:

```powershell
npm install --global windows-build-tools
```

O instala manualmente:
- Visual Studio Build Tools 2019 o superior
- Python 3.x

Luego vuelve a intentar:
```bash
cd poker-assistant/backend
npm install
```

### Opción 2: Usar una versión precompilada

Si la opción 1 falla, puedes intentar:

```bash
cd poker-assistant/backend
npm install better-sqlite3 --build-from-source=false
```

## 🚀 Inicio Rápido

### 1. Backend (Terminal 1)

```bash
cd poker-assistant/backend
npm install
npm run dev
```

✅ Deberías ver: `Backend on http://localhost:8080`

### 2. Frontend (Terminal 2)

```bash
cd poker-assistant/frontend
npm install
npm run dev
```

✅ Deberías ver: `Local: http://localhost:5173`

### 3. Abrir en navegador

Abre `http://localhost:5173` en tu navegador.

## 📋 Uso

1. **Crear sesión**: Define tu banca inicial (200€), BB (0.50€), y límites
2. **Introducir mano**: 
   - Selecciona **Modo Rápido** y elige una categoría de equity
   - O usa **Modo Manual** para introducir tu propia equity
3. **Calcular**: La app te dirá la mejor acción (FOLD/CALL/RAISE) y el sizing sugerido
4. **Registrar resultado**: Después de la mano, introduce el resultado neto en el historial

## 🎯 Configuración por defecto

- **Banca**: 200€
- **BB**: 0.50€ (1 buy-in = 50€)
- **Cap por mano**: 1% de la banca
- **Stop Loss**: -150€ (3 buy-ins)
- **Stop Win**: +250€ (5 buy-ins)

## 🔧 Electron (Opcional)

Solo si quieres un ejecutable de escritorio:

```bash
cd poker-assistant/electron
npm install
npm run dev
```

**Nota**: Debes tener el backend y frontend corriendo primero.

## 📊 Categorías de Equity (Modo Rápido)

| Categoría | Equity | Ejemplo |
|-----------|--------|---------|
| Premium | 65% | AA, KK, QQ, AKs |
| Fuerte | 58% | JJ, TT, AQs, AKo |
| Media | 52% | 99-66, AJs, KQs |
| Overpair | 64% | Pareja superior al board |
| Set | 80% | Trío |
| Nuts | 92% | Mejor mano posible |
| Flush draw | 36% | 9 outs |
| OESD | 32% | 8 outs |

## ❓ Solución de problemas

### El backend no inicia

- Verifica que el puerto 8080 esté libre
- Revisa la instalación de better-sqlite3 (ver arriba)

### El frontend no conecta con el backend

- Asegúrate de que el backend esté corriendo en `http://localhost:8080`
- Verifica que no haya errores de CORS en la consola del navegador

### La base de datos no se crea

- El archivo `poker.db` se crea automáticamente en `poker-assistant/backend/`
- Si hay problemas, elimina `poker.db` y reinicia el backend
