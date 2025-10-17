<!-- index.php -->
<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <title>Menu do Jogo</title>
  <link rel="stylesheet" href="style.css">
</head>
<body class="menu">
  <h1>Joguinho 2D</h1>
  <button onclick="iniciarJogo()">Iniciar</button>
  <button onclick="sair()">Sair</button>

  <script>
    function iniciarJogo() {
      window.location.href = 'jogo.html';
    }
    function sair() {
      alert("Obrigado por jogar!");
    }
  </script>
</body>
</html>
