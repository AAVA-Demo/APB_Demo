(function(){
'use strict';
angular.module('dashboardModule').directive('creditCard',[function(){
return{
restrict:'E',
scope:{card:'='},
template:'<div class="card-item">'+
'<h4>{{card.cardType}} - {{card.cardNumber}}</h4>'+
'<p><strong>Card Holder:</strong> {{card.cardHolderName}}</p>'+
'<div class="row">'+
'<div class="col-xs-6"><small>Credit Limit:</small><br><strong>${{card.creditLimit|number:2}}</strong></div>'+
'<div class="col-xs-6"><small>Available:</small><br><strong>${{card.availableCredit|number:2}}</strong></div>'+
'</div>'+
'<div class="row" style="margin-top:10px">'+
'<div class="col-xs-6"><small>Outstanding:</small><br><strong>${{card.outstandingAmount|number:2}}</strong></div>'+
'<div class="col-xs-6"><small>Monthly Spend:</small><br><strong>${{card.monthlySpend|number:2}}</strong></div>'+
'</div>'+
'</div>'
};
}]);
})();