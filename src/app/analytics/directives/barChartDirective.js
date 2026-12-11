(function() {
'use strict';
angular.module('spendingAnalyticsModule').directive('barChart', [function() {
return {
restrict: 'E',
scope: {
data: '='
},
template: '<canvas id="barChart" width="400" height="200"></canvas>',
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
chart = new Chart(ctx, {
type: 'bar',
data: {
labels: labels,
datasets: [{
label: 'Card-wise Spend',
data: values,
backgroundColor: 'rgba(54, 162, 235, 0.6)',
borderColor: 'rgba(54, 162, 235, 1)',
borderWidth: 1
}]
},
options: {
responsive: true,
maintainAspectRatio: false,
scales: {
y: {
beginAtZero: true
}
}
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