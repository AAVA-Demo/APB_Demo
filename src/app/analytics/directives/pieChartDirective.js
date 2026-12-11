(function() {
'use strict';
angular.module('spendingAnalyticsModule').directive('pieChart', [function() {
return {
restrict: 'E',
scope: {
data: '='
},
template: '<canvas id="pieChart" width="400" height="200"></canvas>',
link: function(scope, element, attrs) {
const ctx = element.find('canvas')[0].getContext('2d');
let chart = null;
scope.$watch('data', function(newData) {
if (newData && Object.keys(newData).length > 0) {
if (chart) {
chart.destroy();
}
const labels = Object.keys(newData);
const values = Object.values(newData);
const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
chart = new Chart(ctx, {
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
maintainAspectRatio: false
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
}]);
})();