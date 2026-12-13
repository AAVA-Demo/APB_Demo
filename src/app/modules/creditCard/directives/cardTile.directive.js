(function(){
'use strict';
angular.module('creditCardModule').directive('cardTile',[function(){
return{
restrict:'E',
scope:{card:'='},
template:'<div class="card-tile"><h4>{{card.bankName}} - {{card.cardType}}</h4><div class="card-number">{{card.cardNumber}}</div><div class="metrics"><div class="metric"><strong>Credit Limit:</strong> {{card.creditLimit|currency:"₹":0}}</div><div class="metric"><strong>Outstanding:</strong> {{card.outstandingAmount|currency:"₹":0}}</div><div class="metric"><strong>Available:</strong> {{card.availableCredit|currency:"₹":0}}</div><div class="metric"><strong>Utilization:</strong> {{card.utilizationRate}}%</div><div class="metric"><strong>Monthly Spend:</strong> {{card.monthlySpend|currency:"₹":0}}</div></div></div>'
};
}]);
})();