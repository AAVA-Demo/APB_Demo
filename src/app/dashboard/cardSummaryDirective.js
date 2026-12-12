(function(){
'use strict';
angular.module('creditCardApp').directive('cardSummary',[function(){
return{
restrict:'E',
scope:{card:'='},
template:'<div class="card-item">'+
'<h4>{{card.cardName}}</h4>'+
'<div class="detail"><strong>Card Number:</strong> {{card.cardNumber}}</div>'+
'<div class="detail"><strong>Type:</strong> {{card.cardType}}</div>'+
'<div class="detail"><strong>Credit Limit:</strong> ${{card.creditLimit|number:2}}</div>'+
'<div class="detail"><strong>Available Credit:</strong> ${{card.availableCredit|number:2}}</div>'+
'<div class="detail"><strong>Outstanding:</strong> ${{card.outstandingAmount|number:2}}</div>'+
'<div class="detail"><strong>Monthly Spend:</strong> ${{card.monthlySpend|number:2}}</div>'+
'<div class="detail"><strong>Expiry:</strong> {{card.expiryDate}}</div>'+
'</div>'
};
}]);
})();