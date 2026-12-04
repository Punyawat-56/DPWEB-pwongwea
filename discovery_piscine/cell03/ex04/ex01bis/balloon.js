$(function () {
  const $balloon = $("#balloon");
  const colors = ["red", "green", "blue"];
  const MIN_SIZE = 200;
  const MAX_SIZE = 420;

  let size = MIN_SIZE;
  let colorIndex = 0;

  function renderBalloon() {
    $balloon.css({
      width: `${size}px`,
      height: `${size}px`,
      backgroundColor: colors[colorIndex]
    });
  }

  $balloon.on("click", function () {
    size += 10;
    colorIndex = (colorIndex + 1) % colors.length;

    if (size > MAX_SIZE) {
      size = MIN_SIZE;
      colorIndex = 0;
    }

    renderBalloon();
  });

  $balloon.on("mouseleave", function () {
    size = Math.max(MIN_SIZE, size - 5);
    colorIndex = (colorIndex - 1 + colors.length) % colors.length;
    renderBalloon();
  });

  renderBalloon();
});
