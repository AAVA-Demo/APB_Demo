(function(){
'use strict';
angular.module('creditCardApp.multiCard').controller('MultiCardController',MultiCardController);
MultiCardController.$inject=['$scope','$q','CardManagementService'];
function MultiCardController($scope,$q,CardManagementService){
var vm=this;
vm.cards=[];
vm.comparison=null;
vm.loading=true;
vm.error=null;
vm.selectedCard=null;
vm.selectCard=selectCard;
vm.clearSelection=clearSelection;
init();
function init(){
loadCards();
}
function loadCards(){
vm.loading=true;
vm.error=null;
CardManagementService.getAllUserCards().then(function(data){
vm.cards=data.cards;
vm.comparison=data.comparison;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
});
}
function selectCard(card){
vm.selectedCard=card;
}
function clearSelection(){
vm.selectedCard=null;
}
}
})();