(function(){
'use strict';
angular.module('creditCardModule').controller('CardComparisonController',['CardManagementService','$scope','NotificationService',function(CardManagementService,$scope,NotificationService){
var vm=this;
vm.cards=[];
vm.selectedCards=[];
vm.loading=true;
vm.init=function(){
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
vm.selectedCards=cards.slice(0,2);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.loading=false;
NotificationService.showError('Failed to load cards for comparison');
$scope.$apply();
});
};
vm.toggleCardSelection=function(card){
var index=vm.selectedCards.findIndex(function(c){return c.cardId===card.cardId;});
if(index>-1){
vm.selectedCards.splice(index,1);
}else{
if(vm.selectedCards.length<4){
vm.selectedCards.push(card);
}
}
};
vm.isSelected=function(card){
return vm.selectedCards.some(function(c){return c.cardId===card.cardId;});
};
vm.init();
}]);
})();