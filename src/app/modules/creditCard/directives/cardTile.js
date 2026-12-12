(function(){
'use strict';
angular.module('creditCardModule').directive('cardTile',['CardDataService',function(CardDataService){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="card-tile" ng-click="selectCard()"><div class="card-header"><h4>{{card.cardType}}</h4><span class="badge" ng-class="{"badge-success":card.status===\'Active\',"badge-danger":card.status!==\'Active\'}">{{card.status}}</span></div><div class="card-body"><p class="card-number">{{card.cardNumber}}</p><p><strong>Holder:</strong> {{card.cardHolderName}}</p><p><strong>Expires:</strong> {{card.expiryDate}}</p><hr><div class="row"><div class="col-xs-6"><small>Credit Limit</small><p><strong>{{card.totalLimit|currency:"₹":0}}</strong></p></div><div class="col-xs-6"><small>Available</small><p><strong>{{card.availableCredit|currency:"₹":0}}</strong></p></div></div><div class="row"><div class="col-xs-6"><small>Outstanding</small><p><strong>{{card.outstandingAmount|currency:"₹":0}}</strong></p></div><div class="col-xs-6"><small>Monthly Spend</small><p><strong>{{card.monthlySpend|currency:"₹":0}}</strong></p></div></div></div></div>',
link:function(scope,element,attrs){
scope.selectCard=function(){
if(scope.onSelect){
scope.onSelect({cardId:scope.card.cardId});
}
};
}
};
}]);
})();