(function() {
'use strict';
angular.module('creditCardApp.analytics').directive('spendingChart', function() {
return {
restrict: 'E',
scope: {
chartType: '@',
chartData: '=',
chartOptions: '='
},
template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link: function(scope, element) {
scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
var chartInstance = null;
scope.$watch('chartData', function(newData) {
if(newData && newData.labels && newData.datasets) {
var ctx = document.getElementById(scope.chartId);
if(ctx) {
if(chartInstance) {
chartInstance.destroy();
}
chartInstance = new Chart(ctx, {
type: scope.chartType || 'bar',
data: newData,
options: scope.chartOptions || {
responsive: true,
maintainAspectRatio: true
}
});
}
}
}, true);
scope.$on('$destroy', function() {
if(chartInstance) {
chartInstance.destroy();
}
});
}
};
});
})();