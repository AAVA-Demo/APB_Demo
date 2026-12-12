(function(){
'use strict';
angular.module('creditCardApp.multiCardManagement').directive('cardComparison',function(){
return{restrict:'E',scope:{comparisonData:'='},template:'<div class="row"><div class="col-md-12"><h3>Card Comparison</h3></div></div><div class="row"><div class="col-md-4" ng-repeat="card in comparisonData.cards"><div class="panel panel-success"><div class="panel-heading">{{card.cardType}}</div><div class="panel-body"><p><strong>Issuer:</strong> {{card.issuer}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Balance:</strong> {{card.currentBalance | currency}}</p><p><strong>Utilization:</strong> {{card.utilizationRate}}%</p><p><strong>Monthly Spend:</strong> {{card.monthlySpend | currency}}</p></div></div></div></div>'};
});
})();