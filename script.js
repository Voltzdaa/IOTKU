
// ======================================
// WEBSOCKET ESP32
// ======================================

const gateway =
  "ws://192.168.0.105:81/";

// ======================================

let websocket;

// ======================================
// CONNECT WEBSOCKET
// ======================================

function initWebSocket()
{
  console.log("Connecting WebSocket...");

  websocket =
    new WebSocket(gateway);

  // ====================================
  // CONNECTED
  // ====================================

  websocket.onopen = () =>
  {
    console.log("WebSocket Connected");

    document.getElementById(
      "serverStatus"
    ).innerHTML = "CONNECTED";

    document.getElementById(
      "serverStatus"
    ).className = "status safe";
  };

  // ====================================
  // DISCONNECTED
  // ====================================

  websocket.onclose = () =>
  {
    console.log(
      "WebSocket Disconnected"
    );

    document.getElementById(
      "serverStatus"
    ).innerHTML = "DISCONNECTED";

    document.getElementById(
      "serverStatus"
    ).className = "status danger";

    // reconnect otomatis
    setTimeout(initWebSocket,2000);
  };

  // ====================================
  // ERROR
  // ====================================

  websocket.onerror = (error) =>
  {
    console.log("WebSocket Error");

    console.log(error);
  };

  // ====================================
  // RECEIVE DATA
  // ====================================

  websocket.onmessage = (event) =>
  {
    const data =
      JSON.parse(event.data);

    // ==================================
    // AMBIL DATA
    // ==================================

    const temperature =
      data.temperature;

    const humidity =
      data.humidity;

    const flame =
      data.flame;

    const fire =
      data.fire;

    // ==================================
    // UPDATE TEXT
    // ==================================

    document.getElementById(
      "tempValue"
    ).innerHTML =
      temperature + "°C";

    document.getElementById(
      "humidValue"
    ).innerHTML =
      humidity + "%";

    document.getElementById(
      "flameValue"
    ).innerHTML =
      flame + "%";

    // ==================================
    // FIRE STATUS
    // ==================================

    if(fire)
    {
      document.body.style.background =
        "#2b0a0a";

      document.getElementById(
        "flameStatus"
      ).innerHTML = "FIRE";

      document.getElementById(
        "flameStatus"
      ).className = "status danger";

      document.getElementById(
        "warningBox"
      ).style.display = "block";
    }
    else
    {
      document.body.style.background =
        "#0f172a";

      document.getElementById(
        "flameStatus"
      ).innerHTML = "SAFE";

      document.getElementById(
        "flameStatus"
      ).className = "status safe";

      document.getElementById(
        "warningBox"
      ).style.display = "none";
    }

    // ==================================
    // CHART
    // ==================================

    const time =
      new Date().toLocaleTimeString();

    tempChart.data.labels.push(time);

    tempChart.data.datasets[0]
      .data.push(temperature);

    // max 10 data
    if(tempChart.data.labels.length > 10)
    {
      tempChart.data.labels.shift();

      tempChart.data.datasets[0]
        .data.shift();
    }

    tempChart.update();
  };
}

// ======================================
// CHART
// ======================================

const ctx =
  document.getElementById(
    'tempChart'
  );

const tempChart =
  new Chart(ctx, {

    type:'line',

    data:{
      labels:[],

      datasets:[{

        label:'Temperature',

        data:[],

        borderWidth:3,

        tension:0.4
      }]
    },

    options:{
      responsive:true,

      scales:{
        y:{
          beginAtZero:true,
          max:100
        }
      }
    }
});

// ======================================
// START
// ======================================

window.onload = () =>
{
  initWebSocket();
};