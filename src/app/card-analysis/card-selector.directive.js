(function(){
'use strict';
angular.module('creditCardApp').directive('cardSelector',[function(){
return{
restrict:'E',
scope:{
cards:'<',
selectedCard:'=',
onSelect:'&'
},
template:'<div class="form-group"><label>Select Card:</label><select class="form-control" ng-model="selectedCard" ng-change="onSelect({cardId:selectedCard})"><option ng-repeat="card in cards" value="{{card.cardId}}">{{card.cardNumber}} - {{card.cardType}}</option></select></div>'
};
}]);
})();