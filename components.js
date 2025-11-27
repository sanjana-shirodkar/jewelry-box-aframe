AFRAME.registerComponent("ring-interaction", {
  schema: {
    ringName: {type: 'string', default: 'A Ring'}
  },

  init: function () {
    var el = this.el;
    var data = this.data;

    // Hover effect
    el.addEventListener('mouseenter', function () {
        var currentScale = el.getAttribute('scale'); 
        el.setAttribute('scale', {
            x: currentScale.x * 1.1, 
            y: currentScale.y * 1.1, 
            z: currentScale.z * 1.1
        });
    });

    el.addEventListener('mouseleave', function () {
        var currentScale = el.getAttribute('scale');
        el.setAttribute('scale', {
            x: currentScale.x / 1.1, 
            y: currentScale.y / 1.1, 
            z: currentScale.z / 1.1
        });
    });

    // Click interaction
    el.addEventListener("click", () => {
      alert("You selected: " + data.ringName);
      console.log("Clicked:", data.ringName);
    });
  }
});