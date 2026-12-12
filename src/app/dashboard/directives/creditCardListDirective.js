(function(){
'use strict';
angular.module('dashboardModule')
.directive('creditCardList',['dashboardService',function(dashboardService){
return{
restrict:'E',
scope:{cards:'='},
template:'<div class="card-list"><div class="card-item" ng-repeat="card in cards"><div class="card-header"><h4>{{card.cardName}}</h4><span class="card-type">{{card.cardType}} ****{{card.cardLastFour}}</span></div><div class="card-body"><div class="card-metric"><span class="label">Credit Limit:</span><span class="value">{{card.currency}} {{card.totalCreditLimit | number:2}}</span></div><div class="card-metric"><span class="label">Available:</span><span class="value">{{card.currency}} {{card.availableCredit | number:2}}</span></div><div class="card-metric"><span class="label">Outstanding:</span><span class="value">{{card.currency}} {{card.outstandingAmount | number:2}}</span></div><div class="card-metric"><span class="label">Monthly Spend:</span><span class="value">{{card.currency}} {{card.monthlySpend | number:2}}</span></div></div></div></div>'
};
}]);
})();