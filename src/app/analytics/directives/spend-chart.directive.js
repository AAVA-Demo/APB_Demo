(function() {
'use strict';
angular.module('creditCard.analytics').directive('spendChart', [function() {
return {
restrict: 'E',
scope: {
data: '='
},
template: '<canvas id="spendChart"></canvas>',
link: function(scope, element, attrs) {
let chart = null;
scope.$watch('data', function(newData) {
if (newData && newData.length > 0) {
renderChart(newData);
}
}, true);
function renderChart(data) {
const canvas = element.find('canvas')[0];
const ctx = canvas.getContext('2d');
if (chart) {
chart.destroy();
}
const labels = data.map(d => d.month);
const values = data.map(d => d.totalSpend);
chart = new Chart(ctx, {
type: 'line',
data: {
labels: labels,
datasets: [{
label: 'Monthly Spend',
data: values,
backgroundColor: 'rgba(51, 122, 183, 0.2)',
borderColor: 'rgba(51, 122, 183, 1)',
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
return '₹' + value.toLocaleString();
}
}
}]
},
tooltips: {
callbacks: {
label: function(tooltipItem) {
return '₹' + tooltipItem.yLabel.toLocaleString();
}
}
}
}
});
}
scope.$on('$destroy', function() {
if (chart) {
chart.destroy();
}
});
}
};
}]);
})();