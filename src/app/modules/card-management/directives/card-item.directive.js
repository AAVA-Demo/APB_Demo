(function(){
'use strict';
angular.module('cardManagementModule').directive('cardItem',function(){
return{restrict:'E',scope:{card:'<',onSelect:'&'},template:'<div class="card-item" ng-click="onSelect({cardId:card.cardId})"><div class="card-header"><span class="card-type">{{card.cardType}}</span><span class="card-bank">{{card.bankName}}</span></div><div class="card-number">{{card.cardNumber}}</div><div class="card-details"><div class="detail-row"><span class="label">Credit Limit:</span><span class="value">{{card.creditLimit|currencyFormat}}</span></div><div class="detail-row"><span class="label">Available:</span><span class="value">{{card.availableCredit|currencyFormat}}</span></div><div class="detail-row"><span class="label">Outstanding:</span><span class="value">{{card.outstandingBalance|currencyFormat}}</span></div><div class="detail-row"><span class="label">Monthly Spend:</span><span class="value">{{card.monthlySpend|currencyFormat}}</span></div></div></div>'};
});
})();