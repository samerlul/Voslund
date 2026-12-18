(() => {
  const metrics = [
  [
    [
      475.2,
      643.8,
      752.5
    ],
    "Median time until the New instance button was visible and enabled. Lower is better."
  ],
  [
    [
      59.8,
      415.7,
      479.9
    ],
    "Median time until the first responsive window appeared. It could take longer for controls to become available."
  ],
  [
    [
      563.5,
      764.9,
      839.9
    ],
    "In 19 out of 20 starts, the New instance button was ready within the time shown for each launcher."
  ]
];
  const buttons = [...document.querySelectorAll('.metric-select button')];
  const bars = document.querySelectorAll('.measure');
  buttons.forEach((button, index) => button.addEventListener('click', () => {
    buttons.forEach(control => control.setAttribute('aria-pressed', String(button === control)));
    const [times, note] = metrics[index];
    bars.forEach((row,i) => {
      row.querySelector('b').textContent = times[i].toFixed(1)+' ms';
      row.querySelector('i').style.width = (100*times[i]/Math.max(...times)).toFixed(2)+'%';
    });
    document.querySelector('.plot p').textContent = note;
  }));
})();
