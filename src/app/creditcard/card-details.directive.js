(function(){
'use strict';
angular.module('creditCardApp').directive('cardDetails',[function(){
return{restrict:'E',scope:{card:'='},template:'<div class="card-details" ng-if="card"><h4>Card Details</h4><p><strong>Card Holder:</strong> {{card.cardHolderName}}</p><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Card Type:</strong> {{card.cardType}}</p><p><strong>Status:</strong> {{card.status}}</p><p><strong>Expiry Date:</strong> {{card.expiryDate}}</p><hr><h5>Financial Summary</h5><p><strong>Credit Limit:</strong> {{card.creditLimit|currency:"₹":0}}</p><p><strong>Available Credit:</strong> {{card.availableCredit|currency:"₹":0}}</p><p><strong>Outstanding Amount:</strong> {{card.outstandingAmount|currency:"₹":0}}</p><p><strong>Monthly Spend:</strong> {{card.monthlySpend|currency:"₹":0}}</p></div>'};
}]);
})();