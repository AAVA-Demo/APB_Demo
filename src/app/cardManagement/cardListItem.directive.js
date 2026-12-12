(function(){
'use strict';
angular.module('cardManagement').directive('cardListItem',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="panel panel-default card-item" ng-click="selectCard()"><div class="panel-body"><h4>{{card.cardType}} {{card.cardNumber}}</h4><p><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</p><p><strong>Balance:</strong> ${{card.balance | number:2}}</p><p><strong>Available:</strong> ${{card.availableCredit | number:2}}</p><p class="text-muted">Expires: {{card.expiryDate}}</p></div></div>',
link:function(scope){
scope.selectCard=function(){
scope.onSelect({card:scope.card});
};
}
};
}]).filter('maskCardNumber',[function(){
return function(cardNumber){
if(!cardNumber)return'';
return cardNumber;
};
}]);
})();