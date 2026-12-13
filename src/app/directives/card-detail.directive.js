(function(){
'use strict';
angular.module('creditCardApp').directive('cardDetail',function(){
return{
restrict:'E',
scope:{card:'=',spend:'='},
template:'<div class="card-item"><h4>{{card.cardNumber}}</h4><p><strong>Card Type:</strong> {{card.cardType}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Available Credit:</strong> {{card.availableCredit | currency}}</p><p><strong>Outstanding Balance:</strong> {{card.outstandingBalance | currency}}</p><p><strong>Monthly Spend:</strong> {{card.monthlySpend | currency}}</p><div ng-if="spend"><h5>Spending Analysis</h5><p><strong>Total Spend:</strong> {{spend.totalSpend | currency}}</p><p><strong>Transaction Count:</strong> {{spend.transactionCount}}</p></div></div>'
};
});
})();