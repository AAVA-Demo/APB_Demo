(function(){
'use strict';
angular.module('multiCardModule').directive('cardDetail',function(){
return{
restrict:'E',
scope:{card:'='},
template:'<div class="panel panel-primary" ng-if="card"><div class="panel-heading"><h3 class="panel-title">Card Details</h3></div><div class="panel-body"><div class="row"><div class="col-xs-6"><strong>Card Number:</strong></div><div class="col-xs-6">{{card.maskedNumber}}</div></div><div class="row"><div class="col-xs-6"><strong>Card Holder:</strong></div><div class="col-xs-6">{{card.holderName}}</div></div><div class="row"><div class="col-xs-6"><strong>Card Type:</strong></div><div class="col-xs-6">{{card.cardType}}</div></div><div class="row"><div class="col-xs-6"><strong>Credit Limit:</strong></div><div class="col-xs-6">${{card.creditLimit}}</div></div><div class="row"><div class="col-xs-6"><strong>Available Credit:</strong></div><div class="col-xs-6">${{card.availableCredit}}</div></div><div class="row"><div class="col-xs-6"><strong>Outstanding Balance:</strong></div><div class="col-xs-6">${{card.outstandingBalance}}</div></div><div class="row"><div class="col-xs-6"><strong>Status:</strong></div><div class="col-xs-6"><span class="status-badge" ng-class="getStatusClass(card.status)">{{card.status}}</span></div></div><div class="row"><div class="col-xs-6"><strong>Expiry Date:</strong></div><div class="col-xs-6">{{card.expiryDate}}</div></div></div></div>',
link:function(scope){
scope.getStatusClass=function(status){
if(!status)return 'status-inactive';
var s=status.toLowerCase();
if(s==='active')return 'status-active';
if(s==='blocked')return 'status-blocked';
return 'status-inactive';
};
}
};
});
})();