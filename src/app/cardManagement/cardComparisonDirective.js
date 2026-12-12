(function(){
'use strict';
angular.module('creditCardApp.cardManagement').directive('cardComparison',function(){
return{
restrict:'E',
scope:{comparisonData:'='},
template:'<div ng-if="comparisonData"><h3>Card Comparison</h3><table class="table table-bordered"><thead><tr><th>Metric</th><th ng-repeat="card in comparisonData.cards">{{card.cardType}}</th></tr></thead><tbody><tr><td>Credit Limit</td><td ng-repeat="limit in comparisonData.comparisonMetrics.creditLimit">{{limit | currency}}</td></tr><tr><td>Utilization Rate</td><td ng-repeat="rate in comparisonData.comparisonMetrics.utilizationRate">{{rate | number:2}}%</td></tr><tr><td>Monthly Spend</td><td ng-repeat="spend in comparisonData.comparisonMetrics.monthlySpend">{{spend | currency}}</td></tr></tbody></table></div>'
};
});
})();