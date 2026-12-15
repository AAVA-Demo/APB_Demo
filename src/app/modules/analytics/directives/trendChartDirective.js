(function() {
'use strict';
angular.module('creditCardApp').directive('trendChart', ['$timeout', function($timeout) {
return {
restrict: 'E',
scope: {
data: '='
},
template: '<canvas id="trendChart"></canvas>',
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
const labels = newData.map(d => d.month);
const amounts = newData.map(d => d.totalSpend);
chart = new Chart(ctx, {
type: 'line',
data: {
labels: labels,
datasets: [{
label: 'Monthly Spend',
data: amounts,
borderColor: '#36A2EB',
backgroundColor: 'rgba(54, 162, 235, 0.2)',
fill: true,
tension: 0.4
}]
},
options: {
responsive: true,
maintainAspectRatio: true,
scales: {
y: {
beginAtZero: true
}
},
plugins: {
legend: {
display: false
}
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