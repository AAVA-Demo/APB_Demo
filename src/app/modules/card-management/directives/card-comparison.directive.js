(function(){
'use strict';
angular.module('creditCard.management').directive('cardComparison',[function(){
return{
restrict:'E',
scope:{cards:'='},
template:'<div class="kpi-card"><h4>Card Comparison</h4><table class="table table-bordered"><thead><tr><th>Card</th><th>Credit Limit</th><th>Available</th><th>Outstanding</th><th>Monthly Spend</th></tr></thead><tbody><tr ng-repeat="card in cards"><td>{{card.cardName}}</td><td>₹{{card.creditLimit | number:0}}</td><td>₹{{card.availableCredit | number:0}}</td><td>₹{{card.outstandingAmount | number:0}}</td><td>₹{{card.monthlySpend | number:0}}</td></tr></tbody></table></div>'
};
}]);
})();