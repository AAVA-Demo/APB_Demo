(function(){
'use strict';
angular.module('creditCardApp').directive('cardDetails',[function(){
return{restrict:'A',scope:{cardData:'='},template:'<div class="panel-body"><h4>{{cardData.cardType}} {{cardData.cardNumber}}</h4><p><strong>Credit Limit:</strong> ${{cardData.creditLimit|number:2}}</p><p><strong>Current Balance:</strong> ${{cardData.currentBalance|number:2}}</p><p><strong>Available Credit:</strong> ${{cardData.availableCredit|number:2}}</p><p><strong>Monthly Spend:</strong> ${{cardData.monthlySpend|number:2}}</p><p><small>Last Transaction: {{cardData.lastTransactionDate|date:"short"}}</small></p></div>'};
}]);
})();