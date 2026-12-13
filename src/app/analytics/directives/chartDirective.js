(function() {
'use strict';
angular.module('spendingAnalytics').directive('chartDirective', [function() {
return {
restrict: 'E',
scope: {
chartData: '=',
chartType: '@'
},
template: '<canvas id="{{canvasId}}"></canvas>',
link: function(scope, element, attrs) {
scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
scope.$watch('chartData', function(newVal) {
if (newVal && newVal.labels && newVal.data) {
var ctx = document.getElementById(scope.canvasId);
if (ctx) {
var chartType = scope.chartType || newVal.type || 'bar';
new Chart(ctx, {
type: chartType,
data: {
labels: newVal.labels,
datasets: [{
label: 'Amount (₹)',
data: newVal.data,
backgroundColor: chartType === 'pie' ? ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'] : '#007bff',
borderColor: '#0056b3',
borderWidth: 1
}]
},
options: {
responsive: true,
maintainAspectRatio: false,
scales: chartType !== 'pie' ? {
yAxes: [{
ticks: {beginAtZero: true}
}]
} : {}
}
});
}
}
});
}
};
}]);
})();