(function() {
'use strict';
angular.module('analyticsModule')
.directive('analyticsChart', [function() {
return {
restrict: 'E',
scope: {
chartData: '=',
chartType: '@',
chartOptions: '='
},
template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link: function(scope, element, attrs) {
scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
var chart = null;
scope.$watch('chartData', function(newData) {
if (newData) {
var ctx = document.getElementById(scope.chartId);
if (ctx) {
if (chart) {
chart.destroy();
}
var chartConfig = {
type: scope.chartType || 'bar',
data: newData,
options: scope.chartOptions || {
responsive: true,
maintainAspectRatio: true
}
};
chart = new Chart(ctx.getContext('2d'), chartConfig);
}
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