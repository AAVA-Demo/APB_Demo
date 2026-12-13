(function(){
'use strict';
angular.module('cardManagementModule').controller('cardManagementCtrl',['$scope','$uibModal','userProfileService','creditCardService','transactionService','analyticsFactory',function($scope,$uibModal,userProfileService,creditCardService,transactionService,analyticsFactory){
const vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.selectedCard=null;
vm.analytics=null;
function init(){
vm.loading=true;
vm.error=null;
userProfileService.getUserCardAssociations().then(()=>creditCardService.getAllCards()).then(cards=>{vm.cards=cards;vm.loading=false;}).catch(err=>{vm.error='Failed to load credit cards. Please try again.';vm.loading=false;console.error(err);});
}
vm.selectCard=function(card){
vm.selectedCard=card;
transactionService.getTransactionsByCard(card.cardId).then(transactions=>{vm.analytics=analyticsFactory.computeCardAnalytics(transactions);openCardDetailsModal();}).catch(err=>{vm.error='Failed to load card details.';console.error(err);});
};
function openCardDetailsModal(){
$uibModal.open({templateUrl:'src/app/card-management/views/card-details-modal.html',controller:'cardDetailsModalCtrl',controllerAs:'modal',resolve:{card:()=>vm.selectedCard,analytics:()=>vm.analytics}});
}
init();
}]);
})();