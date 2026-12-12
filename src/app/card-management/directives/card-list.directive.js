(function(){
'use strict';
angular.module('creditCardManagementModule').directive('cardListDirective',[function(){
return{restrict:'E',scope:{cards:'=',onCardClick:'&'},template:'<div class="row"><div class="col-xs-12 col-md-6" ng-repeat="card in cards"><div class="card-item" ng-click="onCardClick({cardId:card.cardId})"><h4>{{card.cardHolderName}}</h4><p class="card-number">{{card.cardNumber}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit|currency}}</p><p><strong>Available:</strong> {{card.availableCredit|currency}}</p><p><strong>Outstanding:</strong> {{card.outstandingAmount|currency}}</p></div></div></div>'};
}]);
})();