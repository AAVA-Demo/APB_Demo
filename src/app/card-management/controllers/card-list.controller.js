(function(){
'use strict';
angular.module('creditCardManagementModule').controller('CardListController',['CardManagementService','AuthService','$scope','$location',function(CardManagementService,AuthService,$scope,$location){
var vm=this;
vm.cards=[];
vm.isLoading=false;
vm.error=null;
vm.filterType='';
vm.sortBy='cardType';
vm.loadCards=function(){
vm.isLoading=true;
vm.error=null;
var userId=AuthService.getUserId();
CardManagementService.getAllCards(userId).then(function(cards){
vm.cards=cards;
vm.isLoading=false;
},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.isLoading=false;
});
};
vm.selectCard=function(cardId){
$location.path('/cards/'+cardId);
};
vm.getFilteredCards=function(){
var filtered=vm.cards;
if(vm.filterType){
filtered=filtered.filter(function(card){
return card.cardType.toLowerCase().indexOf(vm.filterType.toLowerCase())!==-1;
});
}
return filtered;
};
vm.loadCards();
}]);
})();