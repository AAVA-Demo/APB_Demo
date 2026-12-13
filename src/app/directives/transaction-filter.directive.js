(function(){
'use strict';
angular.module('creditCardApp').directive('transactionFilter',[function(){
return{
restrict:'E',
scope:{cards:'=',onFilter:'&'},
template:'<select class="form-control" ng-model="selectedCard" ng-change="applyFilter()"><option value="">All Cards</option><option ng-repeat="card in cards" value="{{card.cardId}}">{{card.cardType}} - {{card.cardNumber}}</option></select>',
link:function(scope){
scope.selectedCard='';
scope.applyFilter=function(){
scope.onFilter({cardId:scope.selectedCard||null});
};
}
};
}]);
})();