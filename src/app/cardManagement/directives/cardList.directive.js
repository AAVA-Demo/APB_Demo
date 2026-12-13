(function(){
'use strict';
angular.module('cardManagement').directive('cardList',[function(){
return{restrict:'E',scope:{cards:'=',onSelect:'&'},template:'<div><div class="filter-controls"><input type="text" class="form-control" placeholder="Filter cards by name, type, or number" ng-model="filterText"></div><div class="row"><div class="col-md-4 col-sm-6" ng-repeat="card in filteredCards track by card.cardId"><div class="card-summary" ng-click="selectCard(card.cardId)"><div class="card-type">{{card.cardType}} - {{card.cardName}}</div><div class="card-number">{{card.maskedNumber}}</div><div class="row" style="margin-top:10px;"><div class="col-xs-6"><small>Monthly Spend</small><br><strong>₹{{card.monthlySpend|number:2}}</strong></div><div class="col-xs-6"><small>Outstanding</small><br><strong>₹{{card.outstandingAmount|number:2}}</strong></div></div></div></div></div></div>',link:function(scope,element,attrs){
scope.filterText='';
scope.$watch('cards',function(newVal){
scope.updateFilteredCards();});
scope.$watch('filterText',function(){
scope.updateFilteredCards();});
scope.updateFilteredCards=function(){
if(!scope.cards){
scope.filteredCards=[];
return;
}
if(!scope.filterText){
scope.filteredCards=scope.cards;
return;
}
const filter=scope.filterText.toLowerCase();
scope.filteredCards=scope.cards.filter(card=>card.cardName.toLowerCase().includes(filter)||card.cardType.toLowerCase().includes(filter)||card.maskedNumber.includes(filter));
};
scope.selectCard=function(cardId){
scope.onSelect({cardId:cardId});};
}};
}]);
})();