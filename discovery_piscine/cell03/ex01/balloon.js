$(function () {
  const $balloon = $("#balloon");
  const colors = ["red", "green", "blue"];
  let size = 200;
  let idx = 0;

  function render() {
    $balloon.css({ width: size + "px", height: size + "px", backgroundColor: colors[idx] });
  }

  $balloon.on("click", function () {
    size += 10;
    idx = (idx + 1) % colors.length;
    if (size > 420) {
      size = 200;
      idx = 0;
    }
    render();
  });

  $balloon.on("mouseleave", function () {
    size = Math.max(200, size - 5);
    idx = (idx - 1 + colors.length) % colors.length;
    render();
  });

  render();
});
