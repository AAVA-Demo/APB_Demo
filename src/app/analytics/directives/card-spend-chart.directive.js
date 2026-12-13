(function() {
'use strict';
angular.module('app.analytics').directive('cardSpendChart', ['$timeout', function($timeout) {
return {
restrict: 'E',
scope: {data: '='},
template: '<div class="chart-container"><canvas id="cardSpendChart"></canvas></div>',
link: function(scope, element) {
let chart = null;
const renderChart = function() {
if (!scope.data || !scope.data.cardWiseSpend) return;
const ctx = element.find('canvas')[0].getContext('2d');
const labels = scope.data.cardWiseSpend.map(c => c.cardName);
const values = scope.data.cardWiseSpend.map(c => c.totalSpend);
if (chart) chart.destroy();
chart = new Chart(ctx, {
type: 'bar',
data: {
labels: labels,
datasets: [{
label: 'Card-wise Spend',
data: values,
backgroundColor: '#4BC0C0'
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