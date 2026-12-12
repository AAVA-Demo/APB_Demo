(function(){
'use strict';
angular.module('cardManagement.module').directive('cardComparison',function(){
return{restrict:'E',scope:{cards:'='},template:'<div class="panel panel-info"><div class="panel-heading">Card Comparison</div><div class="panel-body"><table class="table table-bordered comparison-table"><thead><tr><th>Metric</th><th ng-repeat="card in cards">{{card.cardType}} {{card.cardNumber}}</th></tr></thead><tbody><tr><td>Credit Limit</td><td ng-repeat="card in cards">${{card.creditLimit.toFixed(2)}}</td></tr><tr><td>Available Credit</td><td ng-repeat="card in cards">${{card.availableCredit.toFixed(2)}}</td></tr><tr><td>Current Balance</td><td ng-repeat="card in cards">${{card.currentBalance.toFixed(2)}}</td></tr><tr><td>Utilization</td><td ng-repeat="card in cards">{{card.utilizationPercentage.toFixed(1)}}%</td></tr></tbody></table></div></div>'};
});
})();