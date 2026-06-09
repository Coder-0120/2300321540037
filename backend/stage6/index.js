const getNotifications = require("./notificationService");
const calculatePriority = require("./priorityCalculator");

async function main() {

  const notifications =await getNotifications();
  const notificationWithScore = [];

  for (let notification of notifications) {
    const score =calculatePriority(notification);
    notificationWithScore.push({...notification,score: score});
  }

  notificationWithScore.sort(
    (a, b) => b.score - a.score
  );

  const top10 =
    notificationWithScore.slice(0, 10);

  console.log(
    "\nTOP 10 PRIORITY NOTIFICATIONS \n"
  );

  top10.forEach((item, index) => {

    console.log(
      `${index + 1}. ${item.Type}`
    );
    console.log(
      `Message : ${item.Message}`
    );
    console.log(
      `Score   : ${item.score.toFixed(2)}`
    );
    console.log(
      `Time    : ${item.Timestamp}`
    );
    console.log(
      "-----------------------------"
    );
  });

}
main();