(function() {
'use strict';
angular.module('creditCardApp').directive('spendingChart', function() {
return {
restrict: 'E',
scope: {
data: '='
},
template: '<div class="chart-container"><canvas id="spendingChart"></canvas></div>',
link: function(scope, element) {
const canvas = element.find('canvas')[0];
const ctx = canvas.getContext('2d');
let chart = null;
scope.$watch('data', function(newData) {
if (!newData || newData.length === 0) return;
const labels = newData.map(function(item) { return item.category; });
const values = newData.map(function(item) { return item.totalAmount; });
const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6'];
if (chart) {
chart.destroy();
}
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
maintainAspectRatio: true,
legend: {
position: 'bottom'
},
title: {
display: true,
text: 'Category-wise Spending'
},
tooltips: {
callbacks: {
label: function(tooltipItem, data) {
const label = data.labels[tooltipItem.index];
const value = data.datasets[0].data[tooltipItem.index];
return label + ': $' + value.toFixed(2);
}
}
}
}
});
}, true);
}
};
});
})();