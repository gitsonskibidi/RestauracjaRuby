const express = require('express');
const app = express();
const PORT = 3000;

// Middleware do parsowania JSON
app.use(express.json());

// Baza danych w pamięci - stoliki
const tables = [
  { id: 1, seats: 2, free: true },
  { id: 2, seats: 4, free: true },
  { id: 3, seats: 4, free: true },
  { id: 4, seats: 6, free: true },
  { id: 5, seats: 8, free: true }
];

// Baza danych w pamięci - rezerwacje
const reservations = [];

// GET / - Strona główna z linkami do endpointów
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="pl">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Restaurant Booking API</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          max-width: 800px;
          margin: 50px auto;
          padding: 20px;
          background-color: #f5f5f5;
        }
        h1 {
          color: #333;
          border-bottom: 3px solid #4CAF50;
          padding-bottom: 10px;
        }
        .endpoint {
          background: white;
          padding: 15px;
          margin: 10px 0;
          border-radius: 5px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .method {
          display: inline-block;
          padding: 5px 10px;
          border-radius: 3px;
          font-weight: bold;
          margin-right: 10px;
        }
        .get { background-color: #4CAF50; color: white; }
        .post { background-color: #2196F3; color: white; }
        a {
          color: #2196F3;
          text-decoration: none;
        }
        a:hover {
          text-decoration: underline;
        }
        code {
          background-color: #f4f4f4;
          padding: 2px 6px;
          border-radius: 3px;
          font-family: monospace;
        }
      </style>
    </head>
    <body>
      <h1>🍽️ Restaurant Booking API</h1>
      <p>Witaj w systemie rezerwacji stolików! Poniżej znajdziesz dostępne endpointy:</p>
      
      <div class="endpoint">
        <span class="method get">GET</span>
        <a href="/tables"><code>/tables</code></a>
        <p>Zwraca listę wszystkich stolików</p>
      </div>
      
      <div class="endpoint">
        <span class="method post">POST</span>
        <code>/reserve</code>
        <p>Tworzy nową rezerwację. Wymaga JSON: <code>{"name": "Jan Kowalski", "time": "19:00", "guests": 4}</code></p>
      </div>
      
      <div class="endpoint">
        <span class="method get">GET</span>
        <a href="/stats"><code>/stats</code></a>
        <p>Zwraca statystyki: liczbę rezerwacji i dostępnych stolików</p>
      </div>
      
      <div class="endpoint">
        <span class="method post">POST</span>
        <code>/reset</code>
        <p>Resetuje stan systemu (usuwa wszystkie rezerwacje)</p>
      </div>
    </body>
    </html>
  `);
});

// GET /tables - Zwraca listę stolików
app.get('/tables', (req, res) => {
  res.json(tables);
});

// POST /reserve - Przyjmuje JSON z danymi, sprawdza dostępność, zapisuje rezerwację
app.post('/reserve', (req, res) => {
  const { name, time, guests } = req.body;

  // Walidacja danych wejściowych
  if (!name || !time || !guests) {
    return res.status(400).json({ 
      error: 'Brakuje wymaganych pól: name, time, guests' 
    });
  }

  // Sprawdzenie czy liczba gości jest dodatnia
  if (guests <= 0) {
    return res.status(400).json({ 
      error: 'Liczba gości musi być większa od 0' 
    });
  }

  // Znajdź dostępny stolik o odpowiedniej liczbie miejsc
  const availableTable = tables.find(
    table => table.free && table.seats >= guests
  );

  if (!availableTable) {
    return res.status(400).json({ 
      error: 'Brak dostępnych stolików dla podanej liczby gości' 
    });
  }

  // Zarezerwuj stolik
  availableTable.free = false;
  const reservation = {
    id: reservations.length + 1,
    tableId: availableTable.id,
    name: name,
    time: time,
    guests: guests
  };
  reservations.push(reservation);

  res.status(201).json({ 
    message: 'Rezerwacja została utworzona',
    reservation: reservation 
  });
});

// GET /stats - Zwraca liczbę aktualnych rezerwacji
app.get('/stats', (req, res) => {
  res.json({ 
    totalReservations: reservations.length,
    availableTables: tables.filter(t => t.free).length,
    reservedTables: tables.filter(t => !t.free).length
  });
});

// Endpoint pomocniczy do resetowania stanu (opcjonalnie, dla testów)
app.post('/reset', (req, res) => {
  tables.forEach(table => table.free = true);
  reservations.length = 0;
  res.json({ message: 'Stan został zresetowany' });
});

// Uruchomienie serwera
app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log('='.repeat(50));
  console.log('Dostępne endpointy:');
  console.log(`  GET  http://localhost:${PORT}/`);
  console.log(`  GET  http://localhost:${PORT}/tables`);
  console.log(`  POST http://localhost:${PORT}/reserve`);
  console.log(`  GET  http://localhost:${PORT}/stats`);
  console.log(`  POST http://localhost:${PORT}/reset`);
  console.log('='.repeat(50));
});
