(function(){
'use strict';
angular.module('creditCard.multiCard').directive('cardList',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="card-item panel panel-default" ng-click="selectCard()"><div class="panel-body"><h4>{{card.cardNumber}}</h4><p><strong>{{card.bankName}}</strong> - {{card.cardType}}</p><p>Limit: ${{card.totalLimit|number:2}}</p><p>Available: ${{card.availableCredit|number:2}}</p></div></div>',
link:function(scope){
scope.selectCard=function(){
scope.onSelect({card:scope.card});
};
}
};
}]);
})();