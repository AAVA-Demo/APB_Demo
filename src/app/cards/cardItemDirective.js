(function(){
'use strict';
angular.module('creditCardApp')
.directive('cardItem',[function(){
return{
restrict:'E',
scope:{card:'='},
template:'<div class="card-tile">'+
'<div class="card-number">{{card.cardType}} - {{card.bankName}}</div>'+
'<div class="card-info">Card: ****{{card.cardNumber.slice(-4)}}</div>'+
'<div class="card-info">Credit Limit: {{card.creditLimit | currency}}</div>'+
'<div class="card-info">Balance: {{card.currentBalance | currency}}</div>'+
'<div class="card-info">Available: {{card.availableCredit | currency}}</div>'+
'<div class="card-info">Status: {{card.status}}</div>'+
'</div>'
};
}]);
})();