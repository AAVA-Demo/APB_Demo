(function() {
'use strict';
angular.module('creditCardApp.analytics').directive('categoryChart', categoryChart);
categoryChart.$inject = ['$window'];
function categoryChart($window) {
return {
restrict: 'E',
scope: {data: '=', onSelect: '&'},
template: '<canvas id="categoryChartCanvas" width="400" height="200"></canvas>',
link: function(scope, element, attrs) {
var canvas = element.find('canvas')[0];
var ctx = canvas.getContext('2d');
var chart = null;
scope.$watch('data', function(newData) {
if (newData && newData.categoryBreakdown) {
if (chart) {
chart.destroy();
}
var labels = newData.categoryBreakdown.map(function(item) { return item.category; });
var dataValues = newData.categoryBreakdown.map(function(item) { return item.totalSpent; });
var backgroundColors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
chart = new Chart(ctx, {
type: 'pie',
data: {
labels: labels,
datasets: [{
data: dataValues,
backgroundColor: backgroundColors
}]
},
options: {
responsive: true,
onClick: function(event, elements) {
if (elements.length > 0) {
var index = elements[0]._index;
var category = newData.categoryBreakdown[index];
scope.onSelect({category: category});
scope.$apply();
}
}
}
});
}
});
}
};
}
})();