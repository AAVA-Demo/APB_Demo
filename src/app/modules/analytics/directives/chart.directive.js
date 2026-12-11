(function() {
'use strict';
angular.module('analyticsModule').directive('chartDirective', ['$timeout', function($timeout) {
return {
restrict: 'E',
scope: {
data: '=',
type: '@',
options: '='
},
template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link: function(scope, element, attrs) {
scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
var chart = null;
var renderChart = function() {
if (!scope.data || !scope.data.length) return;
$timeout(function() {
var canvas = document.getElementById(scope.chartId);
if (!canvas) return;
var ctx = canvas.getContext('2d');
if (chart) {
chart.destroy();
}
var chartData = prepareChartData(scope.data, scope.type);
var chartOptions = scope.options || {responsive: true, maintainAspectRatio: true};
chart = new Chart(ctx, {
type: scope.type,
data: chartData,
options: chartOptions
});
}, 100);
};
var prepareChartData = function(data, type) {
if (type === 'line') {
var labels = data.map(function(d) { return d.month; });
var values = data.map(function(d) { return d.totalSpend; });
return {
labels: labels,
datasets: [{
label: 'Monthly Spend',
data: values,
borderColor: 'rgb(75, 192, 192)',
backgroundColor: 'rgba(75, 192, 192, 0.2)',
fill: true
}]
};
} else if (type === 'pie') {
var labels = data.map(function(d) { return d.category; });
var values = data.map(function(d) { return d.totalSpend; });
var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
return {
labels: labels,
datasets: [{
data: values,
backgroundColor: colors.slice(0, labels.length)
}]
};
} else if (type === 'bar') {
var labels = data.map(function(d) { return d.cardName; });
var values = data.map(function(d) { return d.totalSpend; });
return {
labels: labels,
datasets: [{
label: 'Card-Wise Spend',
data: values,
backgroundColor: 'rgba(54, 162, 235, 0.6)',
borderColor: 'rgba(54, 162, 235, 1)',
borderWidth: 1
}]
};
}
return {labels: [], datasets: []};
};
scope.$watch('data', function(newVal, oldVal) {
if (newVal) {
renderChart();
}
}, true);
scope.$on('$destroy', function() {
if (chart) {
chart.destroy();
}
});
}
};
}]);
})();