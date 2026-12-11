(function(){
'use strict';
angular.module('cardManagement').directive('cardWidget',['$filter','CardDataService',function($filter,CardDataService){
return{
restrict:'E',
scope:{},
bindToController:{card:'<',onSelect:'&'},
controllerAs:'ctrl',
template:'<div class="card-widget" ng-click="ctrl.selectCard()"><div class="card-header"><span class="card-type">{{ctrl.card.cardType}}</span><span class="card-status" ng-class="ctrl.getStatusClass()">{{ctrl.card.status}}</span></div><div class="card-number">{{ctrl.card.cardNumber}}</div><div class="card-holder">{{ctrl.card.cardHolderName}}</div><div class="card-details"><div class="detail-row"><span>Credit Limit:</span><span>{{ctrl.card.creditLimit | currency:"₹"}}</span></div><div class="detail-row"><span>Available:</span><span>{{ctrl.card.availableCredit | currency:"₹"}}</span></div><div class="detail-row"><span>Outstanding:</span><span>{{ctrl.card.outstandingBalance | currency:"₹"}}</span></div><div class="detail-row" ng-if="ctrl.card.spendAnalysis"><span>Monthly Spend:</span><span>{{ctrl.card.spendAnalysis.monthlySpend | currency:"₹"}}</span></div></div></div>',
controller:function(){
var ctrl=this;
ctrl.selectCard=function(){
if(ctrl.onSelect){
ctrl.onSelect({card:ctrl.card});
}
};
ctrl.getStatusClass=function(){
if(!ctrl.card)return '';
switch(ctrl.card.status){
case 'Active':return 'status-active';
case 'Blocked':return 'status-blocked';
case 'Expired':return 'status-expired';
default:return '';
}
};
}
};
}]);
})();