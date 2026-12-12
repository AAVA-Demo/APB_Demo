(function(){
'use strict';
angular.module('creditCard.management').controller('CardListController',['$scope','CardManagementService','CardStateService','$location',function($scope,CardManagementService,CardStateService,$location){
const vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
const userId='user123';
CardManagementService.getAllCards(userId).then(function(data){
vm.cards=data.cards||[];
vm.totalCards=data.totalCards||0;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load credit cards';
vm.loading=false;
$scope.$apply();
});
vm.selectCard=function(card){
CardStateService.selectCard(card);
$location.path('/cards/'+card.cardId);
};
}]);
})();