(function() {
'use strict';
angular.module('creditCard.analytics').directive('categoryChart', [function() {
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
renderChart(newData);
}
}, true);
function renderChart(data) {
const canvas = element.find('canvas')[0];
const ctx = canvas.getContext('2d');
if (chart) {
chart.destroy();
}
const labels = data.map(d => d.category);
const values = data.map(d => d.totalAmount);
const colors = ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chart = new Chart(ctx, {
type: 'pie',
data: {
labels: labels,
datasets: [{
data: values,
backgroundColor: colors.slice(0, values.length)
}]
},
options: {
responsive: true,
maintainAspectRatio: true,
legend: {
position: 'right'
},
tooltips: {
callbacks: {
label: function(tooltipItem, data) {
const dataset = data.datasets[tooltipItem.datasetIndex];
const total = dataset.data.reduce((acc, val) => acc + val, 0);
const currentValue = dataset.data[tooltipItem.index];
const percentage = ((currentValue / total) * 100).toFixed(1);
return data.labels[tooltipItem.index] + ': ₹' + currentValue.toLocaleString() + ' (' + percentage + '%)';
}
}
}
}
});
}
scope.$on('$destroy', function() {
if (chart) {
chart.destroy();
}
});
}
};
}]);
})();