(function() {
'use strict';
angular.module('spendingAnalyticsModule').directive('lineChart', [function() {
return {
restrict: 'E',
scope: {
data: '='
},
template: '<canvas id="lineChart" width="400" height="200"></canvas>',
link: function(scope, element, attrs) {
const ctx = element.find('canvas')[0].getContext('2d');
let chart = null;
scope.$watch('data', function(newData) {
if (newData && newData.length > 0) {
if (chart) {
chart.destroy();
}
const labels = newData.map(d => d.month);
const values = newData.map(d => d.total);
chart = new Chart(ctx, {
type: 'line',
data: {
labels: labels,
datasets: [{
label: 'Monthly Spend',
data: values,
borderColor: 'rgb(75, 192, 192)',
backgroundColor: 'rgba(75, 192, 192, 0.2)',
tension: 0.1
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