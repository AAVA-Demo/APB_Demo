(function(){
'use strict';
angular.module('cardManagement').directive('cardTile',[function(){
return{restrict:'E',scope:{card:'=',onSelect:'&'},template:'<div class="card-tile" ng-click="selectCard()"><div class="card-tile-header"><h4>{{card.cardType}}</h4><span class="card-number">{{card.cardNumber}}</span></div><div class="card-tile-body"><p><strong>Bank:</strong> {{card.bankName}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit|currency}}</p><p><strong>Available:</strong> {{card.availableCredit|currency}}</p><p><strong>Outstanding:</strong> {{card.outstandingAmount|currency}}</p></div></div>',link:function(scope,element,attrs){
scope.selectCard=function(){
scope.onSelect({cardId:scope.card.cardId});
};
}};
}]);
})();