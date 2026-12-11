(function() {
'use strict';
angular.module('creditCardApp').directive('cardComparisonTable', function() {
return {
restrict: 'E',
scope: {
data: '='
},
template: '<div class="comparison-table"><h4>Card-wise Spending Breakdown</h4><table class="table table-striped table-hover"><thead><tr><th ng-click="sortBy(\'cardName\')">Card Name</th><th ng-click="sortBy(\'cardType\')">Type</th><th ng-click="sortBy(\'totalSpend\')">Total Spend</th><th ng-click="sortBy(\'transactionCount\')">Transactions</th><th ng-click="sortBy(\'percentageOfTotal\')">% of Total</th><th>Rewards</th></tr></thead><tbody><tr ng-repeat="card in sortedData"><td>{{card.cardName}}</td><td>{{card.cardType}}</td><td>${{card.totalSpend | number:2}}</td><td>{{card.transactionCount}}</td><td>{{card.percentageOfTotal}}%</td><td>{{card.rewardsProgram}}</td></tr></tbody></table></div>',
link: function(scope) {
scope.sortField = 'totalSpend';
scope.sortReverse = true;
scope.sortBy = function(field) {
if (scope.sortField === field) {
scope.sortReverse = !scope.sortReverse;
} else {
scope.sortField = field;
scope.sortReverse = false;
}
};
scope.$watch('data', function(newData) {
if (!newData) return;
scope.sortedData = newData.slice().sort(function(a, b) {
const aVal = a[scope.sortField];
const bVal = b[scope.sortField];
if (typeof aVal === 'string') {
return scope.sortReverse ? bVal.localeCompare(aVal) : aVal.localeCompare(bVal);
}
return scope.sortReverse ? bVal - aVal : aVal - bVal;
});
}, true);
}
};
});
})();