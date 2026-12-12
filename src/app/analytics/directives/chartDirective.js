(function() {
'use strict';
angular.module('analytics').directive('chartCanvas', function() {
return {
restrict: 'E',
scope: {
data: '=',
options: '=',
type: '@'
},
template: '<canvas id="{{ chartId }}"></canvas>',
link: function(scope, element) {
scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
var canvas = element.find('canvas')[0];
var ctx = canvas.getContext('2d');
var chart;
function renderChart() {
if (chart) {
chart.destroy();
}
if (!scope.data || !scope.type) return;
chart = new Chart(ctx, {
type: scope.type,
data: scope.data,
options: scope.options || {}
});
}
scope.$watch('data', function(newVal) {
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
});
})();