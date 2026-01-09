function registerVolunteer() {
  window.location.href = "volunteer.html";
}

function sendSOS() {
  navigator.geolocation.getCurrentPosition(pos => {
    channel.postMessage({
      type: "SOS",
      lat: pos.coords.latitude,
      lng: pos.coords.longitude
    });

    alert("🚨 SOS sent to volunteers");
  });
}

channel.onmessage = e => {
  if (e.data.type === "ACCEPTED") {
    openMap(e.data.volLat, e.data.volLng, e.data.userLat, e.data.userLng);
  }
};

function openMap(vLat, vLng, uLat, uLng) {
  window.location.href =
    `https://www.google.com/maps/dir/${vLat},${vLng}/${uLat},${uLng}`;
}
