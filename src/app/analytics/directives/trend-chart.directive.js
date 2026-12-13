(function() {
'use strict';
angular.module('app.analytics').directive('trendChart', ['$timeout', function($timeout) {
return {
restrict: 'E',
scope: {data: '='},
template: '<div class="chart-container"><canvas id="trendChart"></canvas></div>',
link: function(scope, element) {
let chart = null;
const renderChart = function() {
if (!scope.data || !scope.data.monthlyTrend) return;
const ctx = element.find('canvas')[0].getContext('2d');
const labels = scope.data.monthlyTrend.map(m => `${m.month} ${m.year}`);
const values = scope.data.monthlyTrend.map(m => m.totalSpend);
if (chart) chart.destroy();
chart = new Chart(ctx, {
type: 'line',
data: {
labels: labels,
datasets: [{
label: 'Monthly Spend',
data: values,
borderColor: '#36A2EB',
backgroundColor: 'rgba(54,162,235,0.2)',
fill: true
}]
},
options: {responsive: true, maintainAspectRatio: true, scales: {yAxes: [{ticks: {beginAtZero: true}}]}}
});
};
scope.$watch('data', function(newVal) {
if (newVal) {
$timeout(renderChart, 100);
}
}, true);
scope.$on('$destroy', function() {
if (chart) chart.destroy();
});
}
};
}]);
})();