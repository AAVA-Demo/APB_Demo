(function() {
'use strict';
angular.module('creditCardApp.analytics').directive('chartDirective', ['$timeout', chartDirective]);
function chartDirective($timeout) {
return {restrict: 'E', scope: {chartData: '=', chartType: '='}, template: '<canvas id="{{canvasId}}" width="400" height="300"></canvas>', link: function(scope, element) {
scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
var chart = null;
scope.$watch('chartData', function(newData) {
if (newData && newData.labels && newData.data) {
$timeout(function() {
renderChart(newData);
}, 100);
}
}, true);
function renderChart(data) {
var canvas = document.getElementById(scope.canvasId);
if (!canvas) return;
var ctx = canvas.getContext('2d');
if (chart) chart.destroy();
var config = {type: scope.chartType || 'pie', data: {labels: data.labels, datasets: [{label: 'Spending', data: data.data, backgroundColor: generateColors(data.data.length), borderColor: '#fff', borderWidth: 2}]}, options: {responsive: true, maintainAspectRatio: true, legend: {display: true, position: 'bottom'}, tooltips: {enabled: true, callbacks: {label: function(tooltipItem, chartData) {
var label = chartData.labels[tooltipItem.index] || '';
var value = chartData.datasets[0].data[tooltipItem.index];
return label + ': ₹' + value.toLocaleString('en-IN');
}}}}};
if (scope.chartType === 'line') {
config.data.datasets[0].fill = false;
config.data.datasets[0].borderColor = '#007bff';
config.data.datasets[0].backgroundColor = 'rgba(0, 123, 255, 0.1)';
config.options.scales = {yAxes: [{ticks: {beginAtZero: true, callback: function(value) { return '₹' + value.toLocaleString('en-IN'); }}}], xAxes: [{ticks: {autoSkip: true, maxTicksLimit: 10}}]};
}
chart = new Chart(ctx, config);
}
function generateColors(count) {
var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
return colors.slice(0, count);
}
scope.$on('$destroy', function() {
if (chart) chart.destroy();
});
}};
}
})();