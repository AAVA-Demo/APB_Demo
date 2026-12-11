(function() {
'use strict';
angular.module('creditCardApp')
.directive('chartDirective', [function() {
return {
restrict: 'E',
scope: {
chartId: '=',
chartType: '=',
chartData: '='
},
template: '<div class="chart-container"><canvas id="{{ chartId }}"></canvas></div>',
link: function(scope, element) {
let chart = null;
function renderChart() {
const canvas = document.getElementById(scope.chartId);
if (!canvas) return;
const ctx = canvas.getContext('2d');
if (chart) {
chart.destroy();
}
if (scope.chartType === 'pie' && scope.chartData) {
const labels = scope.chartData.map(function(d) { return d.category; });
const data = scope.chartData.map(function(d) { return d.totalAmount; });
chart = new Chart(ctx, {
type: 'pie',
data: {
labels: labels,
datasets: [{
data: data,
backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
}]
},
options: {
responsive: true,
maintainAspectRatio: false
}
});
} else if (scope.chartType === 'line' && scope.chartData) {
const labels = scope.chartData.map(function(d) { return d.month; });
const data = scope.chartData.map(function(d) { return d.totalSpend; });
chart = new Chart(ctx, {
type: 'line',
data: {
labels: labels,
datasets: [{
label: 'Monthly Spend',
data: data,
borderColor: '#36A2EB',
fill: false
}]
},
options: {
responsive: true,
maintainAspectRatio: false,
scales: {
yAxes: [{
ticks: {
beginAtZero: true
}
}]
}
}
});
}
}
scope.$on('renderCategoryChart', function(event, data) {
if (scope.chartId === 'categoryChart') {
scope.chartData = data;
renderChart();
}
});
scope.$on('renderTrendChart', function(event, data) {
if (scope.chartId === 'trendChart') {
scope.chartData = data;
renderChart();
}
});
scope.$watch('chartData', function(newVal) {
if (newVal) {
renderChart();
}
});
scope.$on('$destroy', function() {
if (chart) {
chart.destroy();
}
});
}
};
}]);
})();