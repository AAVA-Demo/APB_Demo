(function(){
'use strict';
angular.module('creditCardApp.cardManagement').directive('cardItem',function(){
return{
restrict:'E',
scope:{card:'='},
template:'<div class="panel panel-default"><div class="panel-heading"><h4>{{card.cardType}} - {{card.issuer}}</h4></div><div class="panel-body"><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Current Balance:</strong> {{card.currentBalance | currency}}</p><p><strong>Available Credit:</strong> {{card.availableCredit | currency}}</p><p><strong>Utilization:</strong> {{card.utilizationRate | number:2}}%</p></div></div>'
};
});
})();