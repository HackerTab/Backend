function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours(); // 0 - 23

  const isWeekday = day >= 1 && day <= 5;
  const isWithinHours = hour >= 9 && hour < 17;

  if (isWeekday && isWithinHours) {
    return next();
  }

  return res.status(503).render("closed", {
    title: "Outside Working Hours",
    activePage: "",
    currentTime: now.toLocaleString(),
  });
}

module.exports = workingHours;