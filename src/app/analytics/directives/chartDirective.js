(function() {
'use strict';
angular.module('analyticsModule').directive('chartDirective', ['$timeout', function($timeout) {
return {
restrict: 'E',
scope: {
data: '=',
onSelect: '&'
},
template: '<canvas id="categoryChart" width="400" height="400"></canvas>',
link: function(scope, element, attrs) {
var chartInstance = null;
scope.$watch('data', function(newData) {
if (newData && newData.length > 0) {
$timeout(function() {
renderChart(newData);
}, 100);
}
});
function renderChart(data) {
var ctx = element.find('canvas')[0];
if (!ctx || !window.Chart) return;
if (chartInstance) {
chartInstance.destroy();
}
var labels = data.map(function(item) { return item.category; });
var values = data.map(function(item) { return item.totalSpend; });
var colors = [
'#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
'#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
];
chartInstance = new Chart(ctx, {
type: 'pie',
data: {
labels: labels,
datasets: [{
data: values,
backgroundColor: colors
}]
},
options: {
responsive: true,
maintainAspectRatio: true,
onClick: function(evt, item) {
if (item.length > 0) {
var index = item[0]._index;
var category = labels[index];
scope.$apply(function() {
scope.onSelect({category: category});
});
}
}
}
});
}
scope.$on('$destroy', function() {
if (chartInstance) {
chartInstance.destroy();
}
});
}
};
}]);
})();