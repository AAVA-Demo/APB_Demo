(function() {
'use strict';
angular.module('analytics').directive('chartDirective', chartDirective);
chartDirective.$inject = ['$timeout'];
function chartDirective($timeout) {
return {
restrict: 'A',
scope: {
chartData: '=',
chartType: '@'
},
template: '<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
link: function(scope, element, attrs) {
scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
$timeout(function() {
var ctx = document.getElementById(scope.canvasId);
if (!ctx) return;
ctx = ctx.getContext('2d');
if (scope.chartType === 'line') {
var labels = scope.chartData.map(function(d) { return d.month; });
var data = scope.chartData.map(function(d) { return d.totalSpend; });
new Chart(ctx, {
type: 'line',
data: {
labels: labels,
datasets: [{
label: 'Monthly Spend',
data: data,
borderColor: 'rgb(75, 192, 192)',
backgroundColor: 'rgba(75, 192, 192, 0.2)',
tension: 0.1
}]
},
options: {
responsive: true,
plugins: {
legend: {display: true}
}
}
});
} else if (scope.chartType === 'pie') {
var labels = scope.chartData.map(function(d) { return d.category; });
var data = scope.chartData.map(function(d) { return d.amount; });
new Chart(ctx, {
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
plugins: {
legend: {display: true, position: 'right'}
}
}
});
}
}, 100);
scope.$watch('chartData', function(newVal, oldVal) {
if (newVal !== oldVal) {
}
}, true);
}
};
}
})();