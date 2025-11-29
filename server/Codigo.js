function doGet() {
    return HtmlService.createHtmlOutput(`
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial; }
          .btn { background: blue; color: white; }
        </style>
      </head>
      <body>
        <h1>Mi App</h1>
        <script>
          function login() {
            google.script.run
            .withSuccessHandler(response=>{
                console.log("Ejecución de función del servidor exitosa");
                })
            .withFailureHandler(e=>{
                })
            .validateUser();
          }

          login();
        </script>
      </body>
    </html>
  `);
}

function validateUser(val) {
    if (val === 1) console.log("Bienvenido");
    else console.log("No autorizado");
}
function getUserData() { /* ... */ }
function saveData() { /* ... */ }






function include(path) {
    if (!path || typeof path !== 'string') {
        throw new Error('include_: path inválido -> ' + String(path));
    }
    return HtmlService.createHtmlOutputFromFile(path).getContent();
}