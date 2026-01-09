let userLocation = null;

channel.onmessage = e => {
  if (e.data.type === "SOS") {
    userLocation = e.data;
    document.getElementById("status").innerText = "🚨 SOS RECEIVED!";
    document.getElementById("acceptBtn").style.display = "block";
  }
};

function acceptSOS() {
  navigator.geolocation.getCurrentPosition(pos => {
    channel.postMessage({
      type: "ACCEPTED",
      volLat: pos.coords.latitude,
      volLng: pos.coords.longitude,
      userLat: userLocation.lat,
      userLng: userLocation.lng
    });

    openMap(pos.coords.latitude, pos.coords.longitude,
            userLocation.lat, userLocation.lng);
  });
}

function openMap(vLat, vLng, uLat, uLng) {
  window.location.href =
    `https://www.google.com/maps/dir/${vLat},${vLng}/${uLat},${uLng}`;
}
