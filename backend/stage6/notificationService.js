const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhbnNodWwuMjNiMTU0MTAyNEBhYmVzLmFjLmluIiwiZXhwIjoxNzgwOTg2NDk1LCJpYXQiOjE3ODA5ODU1OTUsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJkMDU0OTljOS1kYmE2LTQ0NTctYWNmZS0zZGYxOTM0YjRlMjAiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJhbnNodWwgdmVybWEiLCJzdWIiOiI5M2I2YzJhNi1iN2UzLTRiMjAtYWY2YS03ZDA5OGU0Y2I3MjMifSwiZW1haWwiOiJhbnNodWwuMjNiMTU0MTAyNEBhYmVzLmFjLmluIiwibmFtZSI6ImFuc2h1bCB2ZXJtYSIsInJvbGxObyI6IjIzMDAzMjE1NDAwMzciLCJhY2Nlc3NDb2RlIjoiY1h1cWh0IiwiY2xpZW50SUQiOiI5M2I2YzJhNi1iN2UzLTRiMjAtYWY2YS03ZDA5OGU0Y2I3MjMiLCJjbGllbnRTZWNyZXQiOiJoTWJjZlVTcUV5QkV5bk1YIn0.TxD2Fog15XnciJjQRoGRnIP3WzZotjsS21ZsPMf6X-8";

async function getNotifications() {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`
        }
      }
    );

    return response.data.notifications;
  } catch (error) {
    console.log("Error while fetching notifications");
    console.log(error.message);
    return [];
  }
}

module.exports = getNotifications;