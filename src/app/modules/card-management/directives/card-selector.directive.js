(function(){
'use strict';
angular.module('creditCard.management').directive('cardSelector',[function(){
return{
restrict:'E',
scope:{cards:'=',onSelect:'&'},
template:'<div><input type="text" class="form-control" placeholder="Search cards..." ng-model="searchText" ng-change="filterCards()"><div ng-repeat="card in filteredCards" class="card-item" ng-click="selectCard(card)"><div class="card-number">{{card.cardName}}</div><div class="card-type">{{card.cardNumber}} - {{card.cardType}}</div></div></div>',
link:function(scope){
scope.filteredCards=scope.cards;
scope.searchText='';
scope.filterCards=function(){
const text=scope.searchText.toLowerCase();
scope.filteredCards=scope.cards.filter(function(card){
return card.cardName.toLowerCase().includes(text)||card.cardType.toLowerCase().includes(text);
});
};
scope.selectCard=function(card){
scope.onSelect({card:card});
};
}
};
}]);
})();