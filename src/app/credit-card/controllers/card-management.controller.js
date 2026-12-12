(function(){
'use strict';
angular.module('creditCardModule').controller('CardManagementController',['CardService','AuthService','$scope','$location',function(CardService,AuthService,$scope,$location){
var vm=this;
vm.cards=[];
vm.isLoading=false;
vm.error=null;
vm.selectedCard=null;
vm.selectCard=selectCard;
function init(){
var token=AuthService.validateSession();
loadCards();
}
function loadCards(){
vm.isLoading=true;
vm.error=null;
CardService.getAllCards().then(function(response){
vm.cards=response.data;
vm.isLoading=false;
},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.isLoading=false;
});
}
function selectCard(cardId){
$location.path('/cards/'+cardId);
}
init();
}]);
})();