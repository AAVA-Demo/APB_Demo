(function(){
'use strict';
angular.module('creditCardApp').directive('cardPortfolio',function(){
return{
restrict:'E',
scope:{cards:'=',onCardSelect:'&'},
template:'<div class="row"><div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards track by card.cardId"><card-display card="card" on-select="selectCard(card)"></card-display></div></div>',
link:function(scope){
scope.selectCard=function(card){
if(scope.onCardSelect){
scope.onCardSelect({card:card});
}
};
}
};
});
})();