(function(){
'use strict';
angular.module('creditCardApp').directive('cardDetailsCard',function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="card-details-wrapper"><div class="card-details" ng-click="onSelect()"><h5>{{card.cardType}} - {{card.status}}</h5><div class="card-number">{{card.cardNumber}}</div><div class="card-info"><strong>Holder:</strong> {{card.cardHolderName}}</div><div class="card-info"><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:2}}</div><div class="card-info"><strong>Available:</strong> ₹{{card.availableCredit | number:2}}</div><div class="card-info"><strong>Outstanding:</strong> ₹{{card.outstandingBalance | number:2}}</div><div class="card-info"><strong>Monthly Spend:</strong> ₹{{card.monthlySpend | number:2}}</div><div class="card-info"><strong>Expires:</strong> {{card.expiryDate}}</div></div></div>'
};
});
})();