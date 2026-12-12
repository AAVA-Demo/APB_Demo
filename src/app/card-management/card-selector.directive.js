(function(){
'use strict';
angular.module('cardManagement').directive('cardSelector',[function(){
return{restrict:'E',scope:{cards:'=',selectedCard:'=',onSelect:'&'},template:'<select class="form-control" ng-model="selectedCard" ng-options="card.cardNumber for card in cards" ng-change="onSelect({card:selectedCard})"></select>'};
}]);
})();