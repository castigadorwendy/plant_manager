<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Plant Data Sorting</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="dashboard-wrapper">
        <nav class="sidebar">
            <h2 class="brand">Plant System</h2>
            <div class="user-card">
                <span class="user-icon">🌸</span>
                <p class="user-name">Castigador</p>
                <p class="user-role">Plant Sorting User</p>
            </div>
            <ul class="nav-links">
                <li><a href="index.html" class="logout-link">Logout</a></li>
            </ul>
        </nav>

        <main class="main-content">
            <h1>Plant Data Sorting</h1>
            
            <div class="sorting-controls">
                <select id="algorithm">
                    <option value="strand">Strand Sort</option>
                    <option value="bubble">Bubble Sort</option>
                </select>
                <button id="sortBtn">Sort Data</button>
            </div>

            <div class="table-container">
                <table id="plantTable">
                    <thead>
                        <tr>
                            <th>NAME</th>
                            <th>SPECIES</th>
                            <th>LOCATION</th>
                            <th>QUANTITY</th>
                        </tr>
                    </thead>
                    <tbody id="plantData">
                        </tbody>
                </table>
            </div>

            <div class="stats-panel">
                <p>Time Taken: <span id="timeTaken">0</span> ms</p>
                <p>Comparisons: <span id="comparisons">0</span></p>
            </div>
        </main>
    </div>
    <script src="jquery.js"></script>
    <script src="plant.js"></script>
</body>
</html>