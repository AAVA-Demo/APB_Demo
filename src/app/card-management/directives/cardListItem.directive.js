(function(){
'use strict';
angular.module('cardManagement').directive('cardListItem',[function(){
return{
restrict:'E',
scope:{card:'='},
template:'<div class="card-item panel panel-default" ng-click="selectCard()"><div class="panel-body"><h4>{{card.cardType}}</h4><p><strong>{{card.maskedNumber}}</strong></p><p>Available: <span class="text-success">{{card.availableCredit|currency}}</span></p><p>Outstanding: <span class="text-danger">{{card.outstandingBalance|currency}}</span></p></div></div>',
link:function(scope,element,attrs){
scope.selectCard=function(){
scope.$parent.vm.selectCard(scope.card.cardId);
};
}
};
}]);
})();