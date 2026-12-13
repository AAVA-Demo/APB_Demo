(function(){
'use strict';
angular.module('app.cardManagement').controller('CardManagementController',['$scope','CardDataService','AuthService',function($scope,CardDataService,AuthService){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.loading=true;
vm.error=null;
var userId=AuthService.getUserId();
function loadCards(){
vm.loading=true;
CardDataService.getUserCards(userId).then(function(cards){
vm.cards=cards;
vm.loading=false;
if(cards.length>0){
vm.selectCard(cards[0]);
}
},function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
}
vm.selectCard=function(card){
vm.selectedCard=card;
};
vm.refreshCards=function(){
CardDataService.clearCache();
loadCards();
};
loadCards();
}]);
})();