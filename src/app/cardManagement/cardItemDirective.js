(function(){
'use strict';
angular.module('creditCardApp.cardManagement').directive('cardItem',function(){
return{restrict:'E',scope:{card:'='},template:'<div class="panel panel-default"><div class="panel-heading"><strong>{{card.cardType}}</strong> - {{card.issuer}}</div><div class="panel-body"><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Available Credit:</strong> {{card.availableCredit | currency}}</p><p><strong>Current Balance:</strong> {{card.currentBalance | currency}}</p><p><strong>Status:</strong> <span class="label label-success">{{card.status}}</span></p></div></div>'};
});
})();