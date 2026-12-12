(function(){
'use strict';
angular.module('app.cardManagement').directive('cardSwitcher',['CardService',function(CardService){
return{
restrict:'E',
scope:{onCardSelect:'&'},
template:`
<div class="card-switcher mb-3">
<label for="cardSelect">Select Card:</label>
<select id="cardSelect" class="form-control" ng-model="selectedCard" ng-change="switchCard()" ng-options="card.cardId as card.cardNumber for card in cards">
<option value="">-- Select a Card --</option>
</select>
</div>
`,
link:function(scope,element,attrs){
scope.cards=[];
scope.selectedCard='';
CardService.getAllCards().then(cards=>{
scope.cards=cards;
});
scope.switchCard=function(){
if(scope.selectedCard){
scope.onCardSelect({cardId:scope.selectedCard});
}
};
}
};
}]);
})();