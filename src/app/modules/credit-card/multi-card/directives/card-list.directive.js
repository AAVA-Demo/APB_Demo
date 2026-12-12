(function(){
'use strict';
angular.module('creditCard.multiCard').directive('ccCardList',function(){
return{restrict:'E',scope:{cards:'=',onSelect:'&'},template:'<div class="card-list"><div class="card-tile" ng-repeat="card in cards track by card.cardId" ng-click="selectCard(card.cardId)"><div class="card-header"><span class="card-type">{{card.cardType}}</span><span class="card-status" ng-class="{\"label-success\":card.status===\"Active\",\"label-danger\":card.status===\"Blocked\",\"label-default\":card.status===\"Inactive\"}">{{card.status}}</span></div><div class="card-number">{{card.cardNumber}}</div><div class="card-holder">{{card.cardHolderName}}</div><div class="card-details"><div class="detail-row"><span class="label">Credit Limit:</span><span class="value">{{card.creditLimit | currency:"$":0}}</span></div><div class="detail-row"><span class="label">Available:</span><span class="value">{{card.availableCredit | currency:"$":0}}</span></div><div class="detail-row"><span class="label">Outstanding:</span><span class="value">{{card.outstandingAmount | currency:"$":0}}</span></div><div class="detail-row"><span class="label">Monthly Spend:</span><span class="value">{{card.monthlySpend | currency:"$":0}}</span></div></div></div></div>',link:function(scope){
scope.selectCard=function(cardId){
scope.onSelect({cardId:cardId});
};
}};
});
})();