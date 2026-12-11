(function(){
'use strict';
angular.module('cardManagement').directive('cardItem',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="card-item" ng-click="selectCard()"><h4>{{card.cardType}} {{card.cardNumber}}</h4><p class="card-number">{{card.bankName}}</p><p class="balance">Balance: ${{card.currentBalance.toFixed(2)}}</p><p>Limit: ${{card.creditLimit.toFixed(2)}}</p></div>',
link:function(scope){
scope.selectCard=function(){
scope.onSelect();
};
}
};
}]);
})();