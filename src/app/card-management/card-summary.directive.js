(function(){
'use strict';
angular.module('cardManagement').directive('cardSummary',[function(){
return{
restrict:'E',
scope:{card:'='},
template:'<div class="card-summary" ng-click="goToDetail()"><h4>{{card.bankName}} - {{card.cardType}}</h4><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit|currency}}</p><p><strong>Available Credit:</strong> {{card.availableCredit|currency}}</p><p><strong>Outstanding:</strong> {{card.outstandingAmount|currency}}</p></div>',
link:function(scope,element,attrs){
scope.goToDetail=function(){
window.location.href='#!/cards/'+scope.card.cardId;
};
}
};
}]);
})();