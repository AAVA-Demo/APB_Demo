(function() {
'use strict';
angular.module('spendingAnalytics').directive('chartDirective', [function() {
return {
restrict: 'E',
scope: {
chartType: '@',
chartData: '=',
chartLabels: '=',
chartTitle: '@'
},
template: '<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
link: function(scope, element, attrs) {
scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
let chart = null;
const renderChart = () => {
if (!scope.chartData || !scope.chartLabels) return;
const canvas = element.find('canvas')[0];
if (!canvas) return;
const ctx = canvas.getContext('2d');
if (chart) chart.destroy();
const config = {
type: scope.chartType || 'bar',
data: {
labels: scope.chartLabels,
datasets: [{
label: scope.chartTitle || 'Data',
data: scope.chartData,
backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'],
borderColor: '#fff',
borderWidth: 1
}]
},
options: {
responsive: true,
maintainAspectRatio: true,
scales: scope.chartType !== 'pie' && scope.chartType !== 'doughnut' ? {
yAxes: [{ticks: {beginAtZero: true}}]
} : {}
}
};
chart = new Chart(ctx, config);
};
scope.$watch('chartData', renderChart, true);
scope.$watch('chartLabels', renderChart, true);
scope.$on('$destroy', () => {
if (chart) chart.destroy();
});
}
};
}]);
})();