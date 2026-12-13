(function() {
'use strict';
angular.module('app.analytics').directive('categoryChart', ['$timeout', function($timeout) {
return {
restrict: 'E',
scope: {data: '='},
template: '<div class="chart-container"><canvas id="categoryChart"></canvas></div>',
link: function(scope, element) {
let chart = null;
const renderChart = function() {
if (!scope.data || !scope.data.categorySpend) return;
const ctx = element.find('canvas')[0].getContext('2d');
const labels = scope.data.categorySpend.map(c => c.category);
const values = scope.data.categorySpend.map(c => c.amount);
if (chart) chart.destroy();
chart = new Chart(ctx, {
type: 'pie',
data: {
labels: labels,
datasets: [{
data: values,
backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
},
options: {responsive: true, maintainAspectRatio: true}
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