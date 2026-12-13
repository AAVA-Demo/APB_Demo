(function(){
'use strict';
angular.module('cardManagementModule').controller('CardListController',['CardManagementService','$scope','$location',function(CardManagementService,$scope,$location){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.selectCard=function(cardId){
CardManagementService.selectCard(cardId);
$location.path('/cards/'+cardId);
};
CardManagementService.getAllCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load cards';
vm.loading=false;
$scope.$apply();
});
}]);
})();