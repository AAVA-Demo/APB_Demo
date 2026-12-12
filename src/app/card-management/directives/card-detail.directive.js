(function(){
'use strict';
angular.module('creditCardManagementModule').directive('cardDetailDirective',[function(){
return{restrict:'E',scope:{card:'=',monthlySpend:'='},template:'<div class="card-detail-header"><h3>{{card.cardHolderName}}</h3><p class="card-number">{{card.cardNumber}}</p><div class="row"><div class="col-sm-3"><strong>Credit Limit:</strong><br>{{card.creditLimit|currency}}</div><div class="col-sm-3"><strong>Available:</strong><br>{{card.availableCredit|currency}}</div><div class="col-sm-3"><strong>Outstanding:</strong><br>{{card.outstandingAmount|currency}}</div><div class="col-sm-3"><strong>Monthly Spend:</strong><br>{{monthlySpend|currency}}</div></div></div>'};
}]);
})();