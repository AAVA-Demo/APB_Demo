(function(){
'use strict';
angular.module('creditCardApp').directive('cardTile',[function(){
return{
restrict:'E',
scope:{card:'=',selected:'='},
template:'<div class="card-tile" ng-class="{selected:selected}"><div class="card-number">{{card.cardNumber}}</div><div><strong>{{card.cardType}}</strong></div><div>Credit Limit: ${{card.creditLimit | number:0}}</div><div>Available: ${{card.availableCredit | number:0}}</div><div>Balance: ${{card.currentBalance | number:0}}</div><div>Monthly Spend: ${{card.monthlySpend | number:0}}</div><div>Utilization: {{card.utilizationRate}}%</div><div>Status: {{card.status}}</div><div ng-if="card.performance"><small>Performance: {{card.performance.categoryBreakdown.length}} categories tracked</small></div></div>'
};
}]);
})();