(function(){
'use strict';
angular.module('creditCardDashboard').directive('cardSummary',cardSummary);
function cardSummary(){
return{
restrict:'E',scope:{card:'='},template:'<div class="card-summary panel panel-default">'+
'<div class="panel-heading"><strong>{{card.cardType}}</strong> {{card.cardNumber}}</div>'+
'<div class="panel-body">'+
'<p><strong>Holder:</strong> {{card.cardHolderName}}</p>'+
'<p><strong>Credit Limit:</strong> ${{card.creditLimit|number:2}}</p>'+
'<p><strong>Available:</strong> ${{card.availableCredit|number:2}}</p>'+
'<p><strong>Outstanding:</strong> ${{card.outstandingAmount|number:2}}</p>'+
'<p><strong>Monthly Spend:</strong> ${{card.monthlySpend|number:2}}</p>'+
'</div></div>'
};
}
})();