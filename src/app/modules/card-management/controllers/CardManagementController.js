(function(){
'use strict';
angular.module('cardManagement')
.controller('CardManagementController',['$scope','CreditCardService',function($scope,CreditCardService){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.selectedCard=null;
vm.selectCard=function(card){
vm.selectedCard=card;
};
vm.clearSelection=function(){
vm.selectedCard=null;
};
function loadCards(){
vm.loading=true;
CreditCardService.getUserCards()
.then(function(cards){
vm.cards=cards;
vm.loading=false;
vm.error=null;
})
.catch(function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
}
loadCards();
}]);
})();