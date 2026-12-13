(function(){
'use strict';
angular.module('creditCardModule').directive('cardListItem',cardListItem);
function cardListItem(){
return{restrict:'E',scope:{card:'<',onSelect:'&'},template:'<div class="card-item" ng-click="onSelect({cardId:card.cardId})"><div class="row"><div class="col-md-8"><h5>{{card.cardType}} - {{card.issuer}}</h5><p class="card-number">{{card.cardNumber}}</p><p class="mb-0"><strong>{{card.cardHolderName}}</strong></p></div><div class="col-md-4 text-right"><span class="badge" ng-class="getStatusClass(card.status)">{{card.status}}</span><p class="mt-2 mb-0"><small>Limit:</small> <strong>{{card.creditLimit | currency:"₹":0}}</strong></p><p class="mb-0"><small>Available:</small> <strong>{{card.availableCredit | currency:"₹":0}}</strong></p></div></div></div>',link:function(scope){
scope.getStatusClass=function(status){
var classMap={Active:'badge-success',Blocked:'badge-danger',Expired:'badge-secondary'};
return classMap[status]||'badge-secondary';
};
}};
}
})();