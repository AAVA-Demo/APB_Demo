(function() {
'use strict';
angular.module('app.analytics').directive('spendingChart', ['$window', function($window) {
return {
restrict: 'E',
scope: {chartData: '=', chartType: '@'},
template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link: function(scope, element, attrs) {
scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
var ctx = null;
var chart = null;
scope.$watch('chartData', function(newData) {
if (newData && newData.length > 0) {
if (chart) chart.destroy();
setTimeout(function() {
ctx = document.getElementById(scope.chartId);
if (!ctx) return;
var labels = newData.map(function(d) {return d.category || d.month;});
var values = newData.map(function(d) {return d.totalAmount || d.totalSpend;});
chart = new Chart(ctx, {
type: scope.chartType || 'bar',
data: {
labels: labels,
datasets: [{
label: scope.chartType === 'line' ? 'Monthly Spend' : 'Category Spend',
data: values,
backgroundColor: 'rgba(54, 162, 235, 0.6)',
borderColor: 'rgba(54, 162, 235, 1)',
borderWidth: 1
}]
},
options: {responsive: true, maintainAspectRatio: false, scales: {yAxes: [{ticks: {beginAtZero: true}}]}}
});
}, 100);
}
});
}
};
}]);
})();