(function(){
'use strict';
angular.module('creditCardModule').controller('CardListController',['$scope','$location','CardManagementService','NotificationService',function($scope,$location,CardManagementService,NotificationService){
const vm=this;
vm.portfolio=null;
vm.loading=true;
vm.selectedCardId=null;
vm.loadCards=function(){
vm.loading=true;
CardManagementService.getAllCards().then(function(portfolio){
vm.portfolio=portfolio;
vm.loading=false;
NotificationService.success('Cards loaded successfully');
}).catch(function(error){
vm.loading=false;
NotificationService.error('Failed to load cards');
console.error('Card load error:',error);
});
};
vm.selectCard=function(cardId){
vm.selectedCardId=cardId;
CardManagementService.setSelectedCard(cardId);
NotificationService.info('Card selected: '+cardId);
};
vm.isSelected=function(cardId){
return vm.selectedCardId===cardId;
};
vm.loadCards();
}]);
})();