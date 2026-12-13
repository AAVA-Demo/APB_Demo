(function(){
'use strict';
angular.module('creditCardModule').controller('CardListController',CardListController);
CardListController.$inject=['CardManagementService','$scope','$state','cards'];
function CardListController(CardManagementService,$scope,$state,cards){
var vm=this;
vm.cards=cards;
vm.loading=false;
vm.error=null;
vm.selectCard=selectCard;
vm.getStatusClass=getStatusClass;
function selectCard(cardId){
$state.go('cardDetail',{id:cardId});
}
function getStatusClass(status){
var classMap={Active:'badge-success',Blocked:'badge-danger',Expired:'badge-secondary'};
return classMap[status]||'badge-secondary';
}
}
})();