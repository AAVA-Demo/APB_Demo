(function() {
'use strict';
angular.module('creditCardApp').directive('categoryChart', ['$timeout', function($timeout) {
return {
restrict: 'E',
scope: {
data: '='
},
template: '<canvas id="categoryChart"></canvas>',
link: function(scope, element, attrs) {
let chart = null;
scope.$watch('data', function(newData) {
if (newData && newData.length > 0) {
$timeout(function() {
const canvas = element.find('canvas')[0];
const ctx = canvas.getContext('2d');
if (chart) {
chart.destroy();
}
const labels = newData.map(d => d.category);
const amounts = newData.map(d => d.totalAmount);
const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
chart = new Chart(ctx, {
type: 'pie',
data: {
labels: labels,
datasets: [{
data: amounts,
backgroundColor: colors
}]
},
options: {
responsive: true,
maintainAspectRatio: true,
legend: {
position: 'bottom'
}
}
});
}, 100);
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