(function() {
'use strict';
angular.module('spendingAnalytics')
.directive('chartDirective', [function() {
return {
restrict: 'E',
scope: {
chartData: '=',
chartType: '@',
chartLabels: '=',
chartOptions: '='
},
template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link: function(scope, element, attrs) {
scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
var canvas = element.find('canvas')[0];
var ctx = canvas.getContext('2d');
var chartInstance = null;
scope.$watchGroup(['chartData', 'chartLabels'], function(newVals) {
if (newVals[0] && newVals[1]) {
if (chartInstance) {
chartInstance.destroy();
}
var config = {
type: scope.chartType || 'pie',
data: {
labels: scope.chartLabels,
datasets: [{
data: scope.chartData,
backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'],
borderWidth: 1
}]
},
options: scope.chartOptions || {
responsive: true,
maintainAspectRatio: true,
animation: {
duration: 300
}
}
};
chartInstance = new Chart(ctx, config);
}
});
scope.$on('$destroy', function() {
if (chartInstance) {
chartInstance.destroy();
}
});
}
};
}]);
})();