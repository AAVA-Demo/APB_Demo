(function(){
'use strict';
angular.module('cardManagement').controller('CardListController',['$scope','$location','CardManagementService','CardStateService',function($scope,$location,CardManagementService,CardStateService){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.selectCard=function(card){
CardStateService.setSelectedCard(card);
$location.path('/cards/'+card.cardId);
};
function loadCards(){
vm.loading=true;
vm.error=null;
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load cards. Please try again.';
vm.loading=false;
console.error('Card list error:',error);
$scope.$apply();
});
}
loadCards();
}]);
})();