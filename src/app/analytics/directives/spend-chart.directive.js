(function() {
'use strict';
angular.module('creditCardApp.analytics').directive('spendChart', [spendChartDirective]);
function spendChartDirective() {
return {
restrict: 'E',
scope: {
chartData: '=',
chartType: '@',
chartTitle: '@'
},
template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
link: function(scope, element, attrs) {
scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
var chart = null;
scope.$watch('chartData', function(newData) {
if (newData && newData.labels && newData.datasets) {
var ctx = document.getElementById(scope.chartId);
if (chart) {
chart.destroy();
}
chart = new Chart(ctx, {
type: scope.chartType || 'bar',
data: newData,
options: {
responsive: true,
maintainAspectRatio: true,
title: {
display: true,
text: scope.chartTitle || 'Chart'
},
legend: {
display: scope.chartType === 'pie' || scope.chartType === 'doughnut'
},
scales: scope.chartType !== 'pie' && scope.chartType !== 'doughnut' ? {
yAxes: [{
ticks: {
beginAtZero: true
}
}]
} : {}
}
});
}
}, true);
scope.$on('$destroy', function() {
if (chart) {
chart.destroy();
}
});
}
};
}
})();