(function(){
'use strict';
angular.module('creditCard.multiCard').directive('cardPortfolioList',['CardDataService',function(CardDataService){
return{
restrict:'E',
scope:{cards:'=',onSelect:'&'},
template:'<div class="row">'+
'<div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards track by card.cardId">'+
'<div class="credit-card" ng-click="selectCard(card)" ng-class="{\"selected\":card.selected}">'+
'<div class="card-header">'+
'<span class="card-type">{{card.cardType}}</span>'+
'<span class="card-status" ng-class="{\"status-active\":card.status===\"Active\",\"status-blocked\":card.status===\"Blocked\"}">{{card.status}}</span>'+
'</div>'+
'<div class="card-number">{{card.cardNumber}}</div>'+
'<div class="card-holder">{{card.cardHolderName}}</div>'+
'<div class="card-expiry">Expires: {{card.expiryDate}}</div>'+
'<div class="card-details">'+
'<div class="detail-item"><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:0}}</div>'+
'<div class="detail-item"><strong>Available:</strong> ₹{{card.availableCredit | number:0}}</div>'+
'<div class="detail-item"><strong>Outstanding:</strong> ₹{{card.outstandingAmount | number:0}}</div>'+
'<div class="detail-item"><strong>Monthly Spend:</strong> ₹{{card.monthlySpend | number:0}}</div>'+
'</div>'+
'</div>'+
'</div>'+
'</div>',
link:function(scope,element,attrs){
scope.selectCard=function(card){
card.selected=!card.selected;
scope.onSelect({card:card});
};
}
};
}]);
})();