(function() {
'use strict';
angular.module('creditCardApp').directive('trendChart', function() {
return {
restrict: 'E',
scope: {
data: '='
},
template: '<div class="chart-container"><canvas id="trendChart"></canvas></div>',
link: function(scope, element) {
const canvas = element.find('canvas')[0];
const ctx = canvas.getContext('2d');
let chart = null;
scope.$watch('data', function(newData) {
if (!newData || newData.length === 0) return;
const labels = newData.map(function(item) { return item.month; });
const values = newData.map(function(item) { return item.totalSpend; });
if (chart) {
chart.destroy();
}
chart = new Chart(ctx, {
type: 'line',
data: {
labels: labels,
datasets: [{
label: 'Monthly Spend',
data: values,
backgroundColor: 'rgba(52, 152, 219, 0.2)',
borderColor: 'rgba(52, 152, 219, 1)',
borderWidth: 2,
fill: true
}]
},
options: {
responsive: true,
maintainAspectRatio: true,
scales: {
yAxes: [{
ticks: {
beginAtZero: true,
callback: function(value) {
return '$' + value.toLocaleString();
}
}
}]
},
tooltips: {
callbacks: {
label: function(tooltipItem) {
return 'Spend: $' + tooltipItem.yLabel.toLocaleString();
}
}
}
}
});
}, true);
}
};
});
})();