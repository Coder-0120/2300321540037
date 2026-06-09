function calculatePriority(notification) {
  let typeWeight = 0;

  if (notification.Type === "Placement") {
    typeWeight = 100;
  } else if (notification.Type === "Result") {
    typeWeight = 70;
  } else {
    typeWeight = 40;
  }

  const currentTime = new Date();

  const notificationTime = new Date(
    notification.Timestamp.replace(" ", "T")
  );

  const differenceInHours =
    (currentTime - notificationTime) /
    (1000 * 60 * 60);

  const recencyScore =
    Math.max(0, 100 - differenceInHours);

  const finalScore =
    (typeWeight * 0.7) +
    (recencyScore * 0.3);

  return finalScore;
}

module.exports = calculatePriority;