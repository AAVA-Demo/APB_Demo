(function(){
'use strict';
angular.module('cardManagementModule').directive('cardDetailView',[function(){
return{restrict:'E',scope:{card:'='},template:'<div class="card-detail" ng-if="card"><h3>Card Details</h3><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Type:</strong> {{card.cardType}}</p><p><strong>Bank:</strong> {{card.bankName}}</p><p><strong>Total Limit:</strong> {{card.totalLimit|currency}}</p><p><strong>Outstanding:</strong> {{card.outstandingAmount|currency}}</p><p><strong>Available Credit:</strong> {{card.availableCredit|currency}}</p></div>'};
}]);
})();