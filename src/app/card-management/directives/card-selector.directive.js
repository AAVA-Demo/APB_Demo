(function(){
'use strict';
angular.module('cardManagementModule').directive('cardSelector',[function(){
return{
restrict:'E',
scope:{card:'=',selected:'=',onSelect:'&'},
template:'<div class="card-item" ng-class="{selected:selected}" ng-click="selectCard()"><h4>{{card.cardType}} {{card.cardNumber}}</h4><p><strong>{{card.cardHolderName}}</strong></p><p>Credit Limit: {{card.creditLimit | currency:"₹":0}}</p><p>Available: {{card.availableCredit | currency:"₹":0}}</p><p>Outstanding: {{card.outstandingBalance | currency:"₹":0}}</p><p class="text-muted"><small>Expires: {{card.expiryDate}}</small></p></div>',
link:function(scope){
scope.selectCard=function(){
scope.onSelect({cardId:scope.card.cardId});
};
}
};
}]);
})();