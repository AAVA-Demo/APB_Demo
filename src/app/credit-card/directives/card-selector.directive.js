(function(){
'use strict';
angular.module('creditCard.management').directive('cardSelector',['CardManagementService','$location',function(CardManagementService,$location){
return{
restrict:'E',
template:'<div class="form-group">'+
'<label>Select Card:</label>'+
'<select class="form-control" ng-model="selectedCardId" ng-change="onCardChange()" ng-options="card.cardId as card.cardNumber for card in cards">'+
'<option value="">-- Choose a card --</option>'+
'</select>'+
'</div>',
link:function(scope){
scope.cards=[];
scope.selectedCardId='';
CardManagementService.getAllCards().then(function(data){
scope.cards=data;
});
scope.onCardChange=function(){
if(scope.selectedCardId){
$location.path('/cards/'+scope.selectedCardId);
}
};
}
};
}]);
})();