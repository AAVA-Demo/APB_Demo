(function() {
'use strict';
angular.module('analyticsModule').directive('chartDirective', ['$timeout', function($timeout) {
return {
restrict: 'E',
scope: {
chartData: '=',
chartType: '@',
chartLabels: '=',
chartOptions: '='
},
template: '<canvas id="{{chartId}}"></canvas>',
link: function(scope, element, attrs) {
scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
var chart = null;
function renderChart() {
if (chart) {
chart.destroy();
}
var canvas = element.find('canvas')[0];
if (!canvas) return;
var ctx = canvas.getContext('2d');
var config = {
type: scope.chartType || 'bar',
data: {
labels: scope.chartLabels || [],
datasets: [{
label: 'Amount',
data: scope.chartData || [],
backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'],
borderWidth: 1
}]
},
options: scope.chartOptions || {
responsive: true,
maintainAspectRatio: false
}
};
chart = new Chart(ctx, config);
}
scope.$watchGroup(['chartData', 'chartLabels'], function(newVals) {
if (newVals[0] && newVals[1]) {
$timeout(function() {
renderChart();
}, 100);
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