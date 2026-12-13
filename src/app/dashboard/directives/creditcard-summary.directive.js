(function(){
'use strict';
angular.module('creditCardApp.dashboard').directive('creditcardSummary',[function(){
return{
restrict:'E',scope:{card:'='},template:'<div class="card-summary"><h4>{{card.bankName}}</h4><p><strong>{{card.cardNumber}}</strong></p><div class="card-info"><div><small>Credit Limit</small><br><strong>₹{{card.creditLimit|number}}</strong></div><div><small>Available</small><br><strong>₹{{card.availableCredit|number}}</strong></div><div><small>Outstanding</small><br><strong>₹{{card.outstandingAmount|number}}</strong></div></div></div>'
};
}]);
})();